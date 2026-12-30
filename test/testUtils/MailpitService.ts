import dayjs from 'dayjs';
import * as z from 'zod';

import { sleep } from '#shared/utils/utils';

const messageIdSchema = z.string().brand<'MessageId'>();
type MessageId = z.infer<typeof messageIdSchema>;

const recipientSchema = z.object({ Name: z.string(), Address: z.string() });
const optionalRecipientArraySchema = z
  .array(recipientSchema)
  .nullable()
  .transform((val) => val ?? []);

const messageSummarySchema = z.object({
  ID: messageIdSchema,
  MessageID: z.string(),
  Read: z.boolean(),
  From: recipientSchema,
  To: z.array(recipientSchema),
  Cc: optionalRecipientArraySchema,
  Bcc: optionalRecipientArraySchema,
  ReplyTo: z.array(recipientSchema),
  Subject: z.string(),
  Created: z.string(),
  Tags: z.array(z.unknown()),
  Size: z.number(),
  Attachments: z.number(),
  Snippet: z.string(),
});
type MessageSummary = z.infer<typeof messageSummarySchema>;

const messagesSchema = z.object({
  messages: z.array(messageSummarySchema),
});

const messageSchema = z.object({
  ID: messageIdSchema,
  MessageID: z.string(),
  From: recipientSchema,
  To: z.array(recipientSchema),
  Cc: optionalRecipientArraySchema,
  Bcc: optionalRecipientArraySchema,
  ReplyTo: z.array(recipientSchema),
  ReturnPath: z.string(),
  Subject: z.string(),
  ListUnsubscribe: z.object({
    Header: z.string(),
    Links: z.unknown(),
    Errors: z.string(),
    HeaderPost: z.string(),
  }),
  Date: z.string(),
  Tags: z.array(z.unknown()),
  Text: z.string(),
  HTML: z.string(),
  Size: z.number(),
  Inline: z.array(z.unknown()),
  Attachments: z.array(z.unknown()),
});

export class MailpitService {
  constructor(private readonly baseUrl: string) {}

  readonly getAllMessages = async () => {
    const response = await fetch(`${this.baseUrl}/api/v1/messages`);
    const body = messagesSchema.parse(await response.json());
    return body.messages;
  };

  readonly getMessage = async (id: MessageId) => {
    const response = await fetch(`${this.baseUrl}/api/v1/message/${id}`);
    return messageSchema.parse(await response.json());
  };

  readonly waitForEmail = async (
    filterMessage: (message: MessageSummary) => boolean,
    timeout: number = 5_000,
  ) => {
    const deadline = dayjs().add(timeout, 'millisecond');
    while (dayjs().isBefore(deadline)) {
      const messages = await this.getAllMessages();
      const filteredMessages = messages.filter(filterMessage);

      if (filteredMessages.length > 1)
        throw new Error('More than one email found');
      if (filteredMessages.length === 1) {
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        return await this.getMessage(filteredMessages[0]!.ID);
      }

      await sleep(200);
    }
    throw new Error('Timeout waiting for email');
  };
}

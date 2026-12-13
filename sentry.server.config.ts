import * as Sentry from '@sentry/nuxt';

Sentry.init({
  dsn: 'https://969fabe9ad03d207b2f6cce68e108dd3@o4512515691118592.ingest.de.sentry.io/4512515698131024',

  // We recommend adjusting this value in production, or using tracesSampler
  // for finer control
  tracesSampleRate: 1.0,

  integrations: [Sentry.consoleIntegration({ levels: ['error', 'warn'] })],

  // Turns off collection of data that could identify users. Adjust per category:
  // https://docs.sentry.io/platforms/javascript/configuration/options/#dataCollection
  dataCollection: {
    userInfo: false,
    graphQL: { document: false, variables: false },
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    httpBodies: [],
    httpHeaders: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
    cookies: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
    urlQueryParams: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
  },

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
});

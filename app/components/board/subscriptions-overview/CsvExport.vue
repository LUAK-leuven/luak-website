<script lang="ts" setup>
  import dayjs from 'dayjs';

  import { csvHeaders } from '~/components/board/subscriptions-overview/helpers';
  import Button from '~/components/shared/Button.vue';

  const props = defineProps<{
    data: {
      id: string;
      userId: string;
      name: string;
      email: string;
      phone_number: string | null;
      has_whatsapp: boolean;
      student: Database['public']['Enums']['student'];
      sportscard: boolean;
      kbf_uiaa_member: Database['public']['Enums']['kbf_uiaa'];
      created_at: string;
      has_paid: boolean;
    }[];
    filename: string;
    disabled?: boolean;
  }>();

  const exportToCSV = () => {
    const csvData = [
      Object.keys(csvHeaders),
      ...props.data.map((row) =>
        Object.values(csvHeaders).map((header) => row[header] ?? ''),
      ),
    ];

    const csvString = csvData.map((row) => row.join(',')).join('\n');

    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });

    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `${props.filename}-${dayjs().format('YYYY-MM-DD')}.csv`,
    );

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
</script>

<template>
  <Button
    class="btn btn-outline btn-sm"
    :disabled="disabled"
    @click="exportToCSV">
    <span class="material-symbols-outlined mr-1">download</span>
    Export CSV
  </Button>
</template>

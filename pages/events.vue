<template>
  <div class="flex flex-col w-full h-[100vh] justify-center items-center space-y-7">
    <div class="text-4xl">All Events</div>
    <UTable :columns="columns" :rows="formattedEvents" class="w-[50vw] h-[50vh]" @row-click="handleRowClick">
      <template #actions-data="{ row }">
        <UDropdown :items="items(row)">
          <UButton color="gray" variant="ghost" icon="i-heroicons-ellipsis-horizontal-20-solid" />
        </UDropdown>
      </template>
    </UTable>
  </div>
</template>

<script setup lang="ts">
import { formatDate } from '~/server/utils/dateFormatter';

const router = useRouter();

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Event Name' },
  { key: 'startTime', label: 'Start Time' },
  { key: 'finishTime', label: 'Finish Time' },
  { key: 'createdAt', label: 'Created At' },
  { key: 'actions', label: 'Actions' }, // Include actions column
];

// Access the event store
const eventStore = useEventsStore();

// Fetch events when the component mounts
onMounted(() => {
  eventStore.fetchEvents();
});

// Format events for the table, including formatting the createdAt date
const formattedEvents = computed(() => {
  return eventStore.events.map(event => ({
    ...event,
    createdAt: formatDate(event.createdAt), // Format the createdAt date
  }));
});

// Define the actions for the dropdown
const items = (row: { id: any; }) => [[
  {
    label: 'View Details',
    icon: 'i-heroicons-eye-20-solid',
    click: () => handleRowClick(row), // Handle view action
  },
  {
    label: 'Edit',
    icon: 'i-heroicons-pencil-square-20-solid',
    click: () => console.log('Edit', row.id),
  },
  {
    label: 'Delete',
    icon: 'i-heroicons-trash-20-solid',
    click: () => console.log('Delete', row.id),
  },
]];

// Handle row click to navigate to event details
const handleRowClick = (row: { id: any; }) => {
  // Navigate to event details page
  router.push({ path: `/EventDetails/${row.id}` }); // Navigate to EventDetails page with event ID
}
</script>

<style scoped>
/* Add any additional styles here */
</style>

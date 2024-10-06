<template>
    <div v-if="event" class="flex flex-col w-full h-[100vh] justify-center items-center space-y-7">
        <h1>Event Details</h1>
        <UCard class="w-96">
            <template #header>
                <div class="flex flex-row justify-between">
                    <p><strong>ID:</strong> {{ event.id }}</p>
                    <p><strong>Name:</strong> {{ event.name }}</p>
                </div>
            </template>
            <div class="flex flex-row justify-between">
                <p><strong>Start Time:</strong> {{ event.startTime }}</p>
                <p><strong>Finish Time:</strong> {{ event.finishTime }}</p>
            </div>
            <template #footer>
                <p><strong>Created At:</strong> {{ formatDate(event.createdAt) }}</p>
            </template>
        </UCard>
    </div>
    <p v-else>Loading event details...</p>
</template>

<script setup lang="ts">
import { formatDate } from '~/server/utils/dateFormatter';

const route = useRoute();
const eventsStore = useEventsStore();

// Access the event data from the store
const event = computed(() => eventsStore.event); // Use computed to reactively get the event

onMounted(async () => {
    const eventId = Number(route.params.id); // Ensure the ID is a number
    if (eventId) {
        await eventsStore.fetchEventById(eventId); // Fetch event by ID when component mounts
    }
});
</script>

<style scoped>
/* Add any additional styles here */
</style>

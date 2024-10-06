<template>
  <div v-if="event">
    <h1>Event Details</h1>
    <p><strong>ID:</strong> {{ event.id }}</p>
    <p><strong>Name:</strong> {{ event.name }}</p>
    <p><strong>Start Time:</strong> {{ event.startTime }}</p>
    <p><strong>Finish Time:</strong> {{ event.finishTime }}</p>
    <p><strong>Created At:</strong> {{ new Date(event.createdAt).toLocaleString() }}</p>
  </div>
  <p v-else>Loading event details...</p>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const eventsStore = useEventsStore();

onMounted(async () => {
  await eventsStore.fetchEventById(route.params.id); // Fetch event by ID when component mounts
});

const event = eventsStore.event; // Access the event data from the store
</script>

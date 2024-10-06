import { defineStore } from "pinia";

interface Event {
  id: number;
  name: string;
  startTime: string | null;
  finishTime: string | null;
  createdAt: Date;
}

export const useEventsStore = defineStore({
  id: "eventsStore",
  state: () => ({
    events: [] as Event[], // Specify the type for events array
    event: {} as Event | null, // Specify the type for a single event
  }),
  actions: {
    async fetchEvents() {
      const { data } = await useFetch<Event[]>("/api/timer/events"); // Specify the expected type
      if (data.value) {
        this.events = data.value; // Store fetched events
      } else {
        console.error("Failed to fetch events");
      }
    },
    async fetchEventById(eventId: number) {
      const { data } = await useFetch<Event>(`/api/timer/events?id=${eventId}`); // Specify the expected type
      if (data.value) {
        this.event = data.value; // Store the fetched event details
      } else {
        console.error("Failed to fetch event");
      }
    },
  },
});

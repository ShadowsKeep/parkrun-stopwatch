import { defineStore } from "pinia";

export const useEventsStore = defineStore({
  id: "eventsStore",
  state: () => ({
    events: [],
    event: {},
  }),
  actions: {
    async fetchEvents() {
      const { data } = await useFetch("/api/timer/events");
      if (data.value) {
        this.events = data.value; // Store fetched events
      } else {
        console.error("Failed to fetch events");
      }
    },
    async fetchEventById(eventId: any) {
      const { data } = await useFetch(`/api/timer/events/${eventId}`);
      if (data.value) {
        this.event = data.value; // Store the fetched event details
      } else {
        console.error("Failed to fetch event");
      }
    },
  },
});

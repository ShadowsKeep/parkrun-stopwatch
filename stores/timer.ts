import { defineStore } from "pinia";

export const useMyTimerStore = defineStore({
  id: "myTimerStore",
  state: () => ({
    time: 0,
    intervalId: null as number | null,
    isRunning: false,
    event: "Ebotse parkrun",
    eventId: 0, // Store the event ID for stopTimer
  }),
  getters: {
    formattedTime: (state) => {
      const hours = String(Math.floor(state.time / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((state.time % 3600) / 60)).padStart(
        2,
        "0"
      );
      const seconds = String(state.time % 60).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`;
    },
  },
  actions: {
    async startTimer() {
      if (this.intervalId) return; // Avoid multiple intervals
      this.intervalId = setInterval(() => {
        this.time++;
      }, 1000);
      this.isRunning = true;

      const startTime = `${String(new Date().getHours()).padStart(
        2,
        "0"
      )}:${String(new Date().getMinutes()).padStart(2, "0")}`;

      const { data, error } = await useFetch("/api/timer/start", {
        method: "post",
        body: JSON.stringify({
          name: this.event, // Name of the event
          start_time: startTime, // Current time in HH:mm format
        }),
      });

      if (error.value) {
        console.error("Error starting timer:", error.value);
        return;
      }

      // Store the event ID from the response
      if (data.value && "id" in data.value) {
        this.eventId = data.value.id;
      } else {
        console.error("Failed to retrieve event ID from the server");
      }
    },
    async stopTimer() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      this.isRunning = false;

      if (this.eventId) {
        const finishTime = `${String(new Date().getHours()).padStart(
          2,
          "0"
        )}:${String(new Date().getMinutes()).padStart(2, "0")}`;

        const { error } = await useFetch("/api/timer/stop", {
          method: "post",
          body: JSON.stringify({
            event_id: this.eventId, // Use the stored event ID
            finish_time: finishTime, // Current time in HH:mm format
          }),
        });

        if (error.value) {
          console.error("Error stopping timer:", error.value);
        }
      }
    },
    toggleTimer() {
      if (this.isRunning) {
        this.stopTimer();
      } else {
        this.startTimer();
      }
    },
    resetTimer() {
      this.stopTimer();
      this.time = 0;
    },
  },
});

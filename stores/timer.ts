import { defineStore } from "pinia";

export const useMyTimerStore = defineStore({
  id: "myTimerStore",
  state: () => ({
    time: 0,
    intervalId: null as number | null,
    isRunning: false,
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
    startTimer() {
      if (this.intervalId) return; // Avoid multiple intervals
      this.intervalId = setInterval(() => {
        this.time++;
      }, 1000);
      this.isRunning = true;
    },
    stopTimer() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      this.isRunning = false;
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

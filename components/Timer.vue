<template>
  <div class="relative flex items-center justify-center min-h-screen">
    <div class="absolute bottom-4 left-4">
      <button @click="toggleTimer" class="px-4 py-2 bg-blue-500 text-3xl w-[15vw] h-[10vh] rounded">
        {{ isRunning ? 'Stop' : 'Start' }}
      </button>
    </div>
    <div class="absolute bottom-4 right-4">
      <button @click="resetTimer" class="px-4 py-2 bg-red-500 text-3xl w-[15vw] h-[10vh] rounded">Reset</button>
    </div>
    <div class="text-9xl lg:text-[250px] font-bold">
      {{ formattedTime }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue';

const time = ref(0);
const intervalId = ref<number | null>(null);
const isRunning = ref(false);

const formattedTime = computed(() => {
  const hours = String(Math.floor(time.value / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((time.value % 3600) / 60)).padStart(2, '0');
  const seconds = String(time.value % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
});

const startTimer = () => {
  if (intervalId.value) return; // Avoid multiple intervals
  intervalId.value = setInterval(() => {
    time.value++;
  }, 1000);
  isRunning.value = true;
};

const stopTimer = () => {
  if (intervalId.value) {
    clearInterval(intervalId.value);
    intervalId.value = null;
  }
  isRunning.value = false;
};

const toggleTimer = () => {
  if (isRunning.value) {
    stopTimer();
  } else {
    startTimer();
  }
};

const resetTimer = () => {
  stopTimer();
  time.value = 0;
};

onUnmounted(() => {
  if (intervalId.value) {
    clearInterval(intervalId.value);
  }
});
</script>

<style scoped>
/* Optional: Custom styles for the timer and buttons */
</style>

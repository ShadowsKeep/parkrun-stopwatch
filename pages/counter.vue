<template>
  <div class="relative flex items-center justify-center min-h-screen font-Montserrat">
    <div class="absolute top-10 justify-center text-3xl font-bold">
      {{ timerStore.event }}
    </div>
    <div class="absolute bottom-4 left-4">
      <button @click="timerStore.toggleTimer" class="px-4 py-2 bg-blue-500 text-3xl w-[15vw] h-[10vh] rounded">
        {{ timerStore.isRunning ? 'Stop' : 'Start' }}
      </button>
    </div>
    <div class="absolute bottom-4 right-4">
      <button @click="timerStore.resetTimer"
        class="px-4 py-2 bg-red-500 text-3xl w-[15vw] h-[10vh] rounded">Reset</button>
    </div>
    <div class="text-9xl lg:text-[250px] font-bold">
      {{ timerStore.formattedTime }}
    </div>
  </div>
</template>

<script lang="ts" setup>
const timerStore = useMyTimerStore();
</script>

<style></style>
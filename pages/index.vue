<template>
  <div class="flex flex-col w-full h-[100vh] justify-center items-center space-y-7">
    <div class="text-4xl">Select Parkrun</div>
    <USelect v-model="event" :options="events" size="xl" @change="store.$patch({ event: event })"
      placeholder="select event" />
    <div class="flex flex-row gap-3">
      <UButton label="Pre-event" @click="$router.push('/counter')" />
      <UButton label="Past Events" @click="$router.push('/Events')" />
    </div>
  </div>
</template>

<script lang="ts" setup>
const store = useMyTimerStore()
const events = ['Ebotse parkrun', 'Serengeti Estate parkrun']
const event = ref()
</script>

<style scoped>
/* Optional: Custom styles for the timer and buttons */
</style>
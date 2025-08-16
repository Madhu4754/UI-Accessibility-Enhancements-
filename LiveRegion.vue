<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
  <p class="sr-only" aria-live="polite" aria-atomic="true">{{ message }}</p>
</template>

<style scoped>
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}
</style>

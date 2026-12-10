<script setup>
defineProps({
  current: { type: Number, required: true },
  total: { type: Number, required: true }
});
</script>

<template>
  <div
    class="progress"
    role="progressbar"
    aria-label="Progression du test"
    :aria-valuemin="1"
    :aria-valuemax="total"
    :aria-valuenow="current"
  >
    <div class="progress-fill" :style="{ width: `${(current / total) * 100}%` }" />
  </div>
</template>

<style scoped>
.progress {
  height: 4px;
  background: rgba(255, 255, 255, 0.18);
}
.progress-fill {
  height: 100%;
  background: var(--color-accent);
  transition: width 0.25s ease;
}
</style>

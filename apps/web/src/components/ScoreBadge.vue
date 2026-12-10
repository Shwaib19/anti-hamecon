<script setup>
defineProps({
  score: { type: Number, required: true },
  total: { type: Number, required: true }
});
</script>

<template>
  <span class="score-badge">Score : <strong>{{ score }}</strong>/{{ total }}</span>
</template>

<style scoped>
.score-badge {
  display: inline-block;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: var(--color-text-on-dark);
  font-size: 0.85rem;
  white-space: nowrap;
}
.score-badge strong { color: var(--color-accent); }
</style>

<script setup>
import { reflexes } from "@luc/shared/reflexes.js";
</script>

<template>
  <section class="reflexes">
    <h2>Mes cinq réflexes</h2>
    <ol class="reflex-list">
      <li v-for="(reflexe, i) in reflexes" :key="i" class="reflex">
        <span class="reflex-num" aria-hidden="true">{{ i + 1 }}</span>
        <span>{{ reflexe }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.reflex-list { list-style: none; margin: var(--space-3) 0 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-3); }
.reflex {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: var(--color-primary-soft);
  border-left: 5px solid var(--color-primary);
  border-radius: var(--radius-md);
  font-weight: 600;
  color: var(--navy-900);
}
.reflex:nth-child(even) { background: var(--color-accent-soft); border-left-color: var(--color-accent); }
.reflex-num {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--navy-900);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 800;
}
</style>

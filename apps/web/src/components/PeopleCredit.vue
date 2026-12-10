<script setup>
import { trainer, creator } from "../config/people.js";
import PersonAvatar from "./PersonAvatar.vue";

const people = [
  { key: "trainer", person: trainer },
  { key: "creator", person: creator }
];
</script>

<template>
  <ul class="credit">
    <li v-for="{ key, person } in people" :key="key" class="credit-card">
      <PersonAvatar :person="person" class="credit-photo" />
      <div class="credit-text">
        <span class="credit-role">{{ person.role }}</span>
        <strong class="credit-name">{{ person.name }}</strong>
        <span v-if="person.title" class="credit-title">{{ person.title }}</span>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.credit {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}
.credit-card {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-4);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-md);
}
.credit-photo { --avatar-size: 52px; --avatar-ring: var(--color-accent); }
.credit-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.credit-role {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}
.credit-name {
  font-size: 1.05rem;
  line-height: 1.25;
  color: #fff;
  overflow-wrap: anywhere;
}
.credit-title {
  font-size: 0.85rem;
  line-height: 1.3;
  color: var(--color-text-on-dark-muted);
}

@media (min-width: 640px) {
  .credit { grid-template-columns: 1fr 1fr; gap: var(--space-4); }
  .credit-card { padding: var(--space-4); }
  .credit-photo { --avatar-size: 60px; }
}
</style>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useQuizStore } from "../stores/quiz.js";
import ProgressBar from "./ProgressBar.vue";
import ScoreBadge from "./ScoreBadge.vue";

const route = useRoute();
const quiz = useQuizStore();

const inQuiz = computed(() => route.name === "scenario");
const inAdmin = computed(() => String(route.name || "").startsWith("admin"));
</script>

<template>
  <header class="app-header on-dark">
    <div class="header-inner">
      <component :is="inQuiz ? 'span' : 'router-link'" v-bind="inQuiz ? {} : { to: '/' }" class="brand">
        <svg class="brand-mark" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z"
            fill="var(--color-accent)"
          />
          <path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="var(--navy-900)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="brand-text">
          <span class="brand-title">Anti-hameçonnage</span>
          <span class="brand-sub">Lions &amp; LEO · JIL</span>
        </span>
      </component>

      <div v-if="inQuiz" class="header-quiz">
        <span class="header-step"><span class="step-long">Message </span>{{ quiz.currentStep }}/{{ quiz.totalSteps }}</span>
        <ScoreBadge :score="quiz.localScore" :total="quiz.totalSteps" />
      </div>
      <span v-else-if="inAdmin" class="header-note">Administration</span>
      <router-link v-else to="/about" class="header-link">À propos</router-link>
    </div>

    <ProgressBar v-if="inQuiz" :current="quiz.currentStep" :total="quiz.totalSteps" />
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--navy-900);
  color: var(--color-text-on-dark);
  box-shadow: 0 2px 10px rgba(10, 24, 48, 0.3);
}
.header-inner {
  max-width: var(--max-width-wide);
  margin: 0 auto;
  padding: 0 var(--space-4);
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  color: inherit;
  text-decoration: none;
}
.brand-text { display: flex; flex-direction: column; line-height: 1.15; }
.brand-title { font-weight: 800; font-size: 1rem; letter-spacing: 0.01em; }
.brand-sub { font-size: 0.72rem; color: var(--color-text-on-dark-muted); }

.header-quiz { display: flex; align-items: center; gap: var(--space-3); }
.header-step { font-size: 0.85rem; font-weight: 600; color: var(--color-text-on-dark-muted); white-space: nowrap; }
.header-note { font-size: 0.85rem; color: var(--color-text-on-dark-muted); }
.header-link {
  font-size: 0.85rem;
  color: var(--color-text-on-dark-muted);
  text-decoration: none;
  padding: 0.3rem 0.6rem;
  border-radius: var(--radius-sm);
}
.header-link:hover { color: #fff; background: rgba(255, 255, 255, 0.1); }

@media (max-width: 480px) {
  .step-long { display: none; }
  .header-step { color: #fff; font-weight: 700; }
}
</style>

<script setup>
import { computed, nextTick, ref } from "vue";
import { useRouter } from "vue-router";
import { scenarios } from "@luc/shared/scenarios.js";
import { useQuizStore } from "../stores/quiz.js";
import MessageCard from "../components/MessageCard.vue";
import FeedbackPanel from "../components/FeedbackPanel.vue";

const router = useRouter();
const quiz = useQuizStore();

if (!quiz.result) {
  router.replace({ name: "registration" });
}

const openId = ref(null);
const rowEls = ref({});

const items = computed(() =>
  scenarios.map((scenario) => {
    const selectedIndex = quiz.answers[scenario.id];
    return {
      scenario,
      selectedIndex,
      isCorrect: Boolean(scenario.options[selectedIndex]?.correct)
    };
  })
);

const missedCount = computed(() => items.value.filter((i) => !i.isCorrect).length);

async function toggle(id) {
  openId.value = openId.value === id ? null : id;
  if (openId.value === null) return;
  await nextTick();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  rowEls.value[id]?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}
</script>

<template>
  <div class="page">
    <h1>Revoir les réponses</h1>
    <p class="text-muted">
      <template v-if="missedCount > 0">
        {{ missedCount }} message{{ missedCount > 1 ? "s" : "" }} à revoir. Touchez un numéro pour afficher sa correction.
      </template>
      <template v-else>Aucune erreur, bravo ! Touchez un numéro pour relire sa correction.</template>
    </p>

    <ul class="review-list">
      <li
        v-for="item in items"
        :key="item.scenario.id"
        :ref="(el) => (rowEls[item.scenario.id] = el)"
        class="review-item"
        :class="{ 'review-item--open': openId === item.scenario.id }"
      >
        <button
          type="button"
          class="review-row"
          :aria-expanded="openId === item.scenario.id"
          :aria-controls="`review-panel-${item.scenario.id}`"
          @click="toggle(item.scenario.id)"
        >
          <span class="review-num" :class="item.isCorrect ? 'review-num--ok' : 'review-num--ko'">
            {{ item.scenario.id }}
          </span>
          <span class="review-label">
            Message {{ item.scenario.id }}
            <span class="text-muted text-sm">· {{ item.scenario.canal }}</span>
          </span>
          <span class="badge" :class="item.isCorrect ? 'badge-success' : 'badge-danger'">
            {{ item.isCorrect ? "✓ Réussi" : "✗ À revoir" }}
          </span>
          <span class="review-chevron" aria-hidden="true">▾</span>
        </button>

        <div v-if="openId === item.scenario.id" :id="`review-panel-${item.scenario.id}`" class="review-panel">
          <MessageCard :scenario="item.scenario" />
          <FeedbackPanel :scenario="item.scenario" :selected="item.selectedIndex" soft />
        </div>
      </li>
    </ul>

    <router-link to="/resultats" class="btn btn-secondary back">Retour au résultat</router-link>
  </div>
</template>

<style scoped>
.review-list { list-style: none; margin: var(--space-4) 0 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-2); }

.review-item {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  scroll-margin-top: calc(var(--header-height) + var(--space-3));
}
.review-item--open { border-color: var(--color-primary); box-shadow: var(--shadow-card); }

.review-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: none;
  border: none;
  border-radius: var(--radius-md);
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.review-row:hover { background: var(--color-bg); }

.review-num {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  border: 2px solid;
}
.review-num--ok { background: var(--color-success-bg); border-color: var(--color-success-border); color: var(--color-success-dark); }
.review-num--ko { background: var(--color-danger-bg); border-color: var(--color-danger-border); color: var(--color-danger-dark); }

.review-label { flex: 1; font-weight: 700; }
.review-chevron { color: var(--color-text-muted); transition: transform 0.15s ease; }
.review-item--open .review-chevron { transform: rotate(180deg); }

.review-panel {
  padding: 0 var(--space-4) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.back { margin-top: var(--space-5); }
</style>

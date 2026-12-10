<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useQuizStore } from "../stores/quiz.js";
import ReflexesList from "../components/ReflexesList.vue";

const router = useRouter();
const quiz = useQuizStore();

if (!quiz.result) {
  router.replace({ name: "registration" });
}

const CIRCUMFERENCE = 2 * Math.PI * 52;
const animated = ref(false);
onMounted(() => requestAnimationFrame(() => (animated.value = true)));

const score = computed(() => quiz.result?.score ?? 0);
const total = computed(() => quiz.result?.total ?? 0);
const missed = computed(() => total.value - score.value);
const dashOffset = computed(() =>
  animated.value ? CIRCUMFERENCE * (1 - score.value / (total.value || 1)) : CIRCUMFERENCE
);

const name = computed(() => (quiz.prenomPseudo ? `, ${quiz.prenomPseudo}` : ""));

const level = computed(() => {
  if (score.value >= 8) {
    return {
      tone: "ok",
      title: `Excellent${name.value} !`,
      text: "Vous avez d'excellents réflexes face au hameçonnage. Continuez à vérifier avant de cliquer."
    };
  }
  if (score.value >= 6) {
    return {
      tone: "mid",
      title: `Bon réflexe${name.value}, à consolider`,
      text: "Vous repérez la plupart des pièges. Relisez les corrections des messages ratés pour combler les derniers points faibles."
    };
  }
  return {
    tone: "ko",
    title: `Courage${name.value}`,
    text: "Pas de panique : c'est précisément le but de l'exercice. Relisez les corrections puis rejouez pour progresser."
  };
});

function replay() {
  quiz.reset();
  router.push({ name: "registration" });
}
</script>

<template>
  <div v-if="quiz.result" class="page">
    <div class="card result" :class="`result--${level.tone}`">
      <p class="result-eyebrow">Votre résultat</p>

      <svg class="gauge" viewBox="0 0 120 120" role="img" :aria-label="`Score : ${score} sur ${total}`">
        <circle class="gauge-track" cx="60" cy="60" r="52" />
        <circle
          class="gauge-fill"
          cx="60"
          cy="60"
          r="52"
          transform="rotate(-90 60 60)"
          :stroke-dasharray="CIRCUMFERENCE"
          :stroke-dashoffset="dashOffset"
        />
        <text x="60" y="64" text-anchor="middle" class="gauge-score">{{ score }}</text>
        <text x="60" y="82" text-anchor="middle" class="gauge-total">sur {{ total }}</text>
      </svg>

      <h1 class="result-title">{{ level.title }}</h1>
      <p class="result-text">{{ level.text }}</p>

      <p v-if="missed > 0" class="result-missed">
        <span class="badge badge-danger">{{ missed }} message{{ missed > 1 ? "s" : "" }} à revoir</span>
      </p>
    </div>

    <div class="card block">
      <ReflexesList />
    </div>

    <div class="actions">
      <router-link to="/revoir" class="btn btn-secondary">Revoir les réponses</router-link>
      <button type="button" class="btn btn-primary" @click="replay">Rejouer</button>
    </div>
  </div>
</template>

<style scoped>
.result { text-align: center; border-top: 6px solid var(--result-color); }
.result--ok { --result-color: var(--color-success); }
.result--mid { --result-color: var(--color-accent); }
.result--ko { --result-color: var(--color-danger); }

.result-eyebrow {
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: var(--space-3);
}

.gauge { width: 170px; height: 170px; display: block; margin: 0 auto var(--space-4); }
.gauge-track { fill: none; stroke: var(--color-border); stroke-width: 10; }
.gauge-fill {
  fill: none;
  stroke: var(--result-color);
  stroke-width: 10;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.9s ease;
}
.gauge-score { font-size: 38px; font-weight: 800; fill: var(--color-text); }
.gauge-total { font-size: 11px; fill: var(--color-text-muted); }

.result-title { font-size: 1.5rem; }
.result-text { color: var(--color-text-muted); max-width: 46ch; margin-left: auto; margin-right: auto; }
.result-missed { margin: var(--space-3) 0 0; }

.block { margin-top: var(--space-4); }
.actions { display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-5); }

@media (min-width: 560px) {
  .actions { flex-direction: row; }
}
</style>

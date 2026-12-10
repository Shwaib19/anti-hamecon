<script setup>
import { computed, nextTick, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useQuizStore } from "../stores/quiz.js";
import MessageCard from "../components/MessageCard.vue";
import QuestionOptions from "../components/QuestionOptions.vue";
import FeedbackPanel from "../components/FeedbackPanel.vue";
import AlertBox from "../components/AlertBox.vue";

const props = defineProps({ step: { type: [String, Number], required: true } });
const route = useRoute();
const router = useRouter();
const quiz = useQuizStore();

const feedbackEl = ref(null);
const optionsEl = ref(null);
const submitting = ref(false);
const error = ref("");

function syncStep() {
  const step = Number(props.step);
  if (!quiz.participantId || !Number.isInteger(step) || step < 1 || step > quiz.totalSteps) {
    router.replace({ name: "registration" });
    return;
  }
  quiz.currentStep = step;
  error.value = "";
}
syncStep();
watch(() => route.params.step, syncStep);

const scenario = computed(() => quiz.currentScenario);
const selected = computed(() => {
  const value = quiz.answers[scenario.value?.id];
  return value === undefined ? null : value;
});

async function select(index) {
  quiz.answerCurrent(index);
  await nextTick();

  const feedback = feedbackEl.value;
  const chosen = optionsEl.value?.querySelector(".option--ok, .option--ko");
  if (!feedback || !chosen) return;

  // On ne défile que si le début de la correction n'est pas déjà visible,
  // et on cale la réponse choisie en haut pour qu'elle reste sous les yeux.
  const top = feedback.getBoundingClientRect().top;
  const bannerVisible = top >= 0 && top + 160 <= window.innerHeight;
  if (bannerVisible) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  chosen.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

async function next() {
  if (submitting.value) return;
  if (quiz.isLastStep) {
    submitting.value = true;
    error.value = "";
    try {
      await quiz.finish();
      router.push({ name: "results" });
    } catch (err) {
      error.value = err.message || "Erreur inconnue.";
    } finally {
      submitting.value = false;
    }
  } else {
    quiz.goToNextStep();
    router.push({ name: "scenario", params: { step: quiz.currentStep } });
  }
}
</script>

<template>
  <div v-if="scenario" class="page page--wide">
    <div class="quiz-grid">
      <div class="quiz-message">
        <p class="quiz-hint">Examinez attentivement ce message, puis choisissez votre réaction.</p>
        <MessageCard :key="scenario.id" :scenario="scenario" />
      </div>

      <div class="quiz-answer">
        <div ref="optionsEl" class="card">
          <QuestionOptions :scenario="scenario" :selected="selected" :order="quiz.orderFor(scenario)" @select="select" />
        </div>

        <div ref="feedbackEl" class="feedback-wrap" aria-live="polite">
          <FeedbackPanel v-if="selected !== null" :scenario="scenario" :selected="selected" />
        </div>

        <div v-if="selected !== null" class="next-bar">
          <AlertBox v-if="error">
            Impossible d'enregistrer vos réponses : {{ error }}. Vérifiez votre connexion puis réessayez.
          </AlertBox>
          <button type="button" class="btn btn-primary" :disabled="submitting" @click="next">
            {{ submitting ? "Envoi en cours…" : error ? "Réessayer" : quiz.isLastStep ? "Voir mon résultat" : "Message suivant →" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quiz-grid {
  display: grid;
  gap: var(--space-5);
}
.quiz-hint {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-muted);
  margin-bottom: var(--space-3);
}
.quiz-answer { display: flex; flex-direction: column; gap: var(--space-4); }
.feedback-wrap:empty { display: none; }
.quiz-answer :deep(.option) { scroll-margin-top: calc(var(--header-height) + var(--space-3)); }

@media (min-width: 900px) {
  .quiz-grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    align-items: start;
    gap: var(--space-6);
  }
  .quiz-message {
    position: sticky;
    top: calc(var(--header-height) + var(--space-4));
  }
}
</style>

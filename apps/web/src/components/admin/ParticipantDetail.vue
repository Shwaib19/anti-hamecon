<script setup>
defineProps({
  participant: { type: Object, required: true }
});
const emit = defineEmits(["close"]);
</script>

<template>
  <div class="detail">
    <div class="detail-head">
      <div>
        <h2>{{ participant.prenomPseudo }}</h2>
        <p class="text-sm text-muted">{{ participant.clubFonction || "Club / fonction non renseigné" }}</p>
      </div>
      <button type="button" class="btn btn-secondary btn-auto" @click="emit('close')">Fermer</button>
    </div>

    <p v-if="participant.score !== null" class="detail-score">
      Score : <strong>{{ participant.score }}/{{ participant.total }}</strong>
    </p>
    <p v-else class="text-muted">Test non terminé : aucune réponse enregistrée.</p>

    <ul class="answers">
      <li
        v-for="answer in participant.answers"
        :key="answer.scenarioId"
        class="answer"
        :class="answer.isCorrect ? 'answer--ok' : 'answer--ko'"
      >
        <div class="answer-head">
          <span class="badge" :class="answer.isCorrect ? 'badge-success' : 'badge-danger'">
            {{ answer.isCorrect ? "✓ Correct" : "✗ Incorrect" }}
          </span>
          <strong>{{ answer.categorie }}</strong>
        </div>
        <p v-if="!answer.isCorrect" class="answer-detail">
          <span class="answer-label">Réponse donnée</span> {{ answer.selectedOptionText }}<br />
          <span class="answer-label answer-label--good">Bonne réponse</span> {{ answer.correctOptionText }}
        </p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.detail-head { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--space-3); }
.detail-score { font-size: 1.05rem; }
.answers { list-style: none; padding: 0; margin: var(--space-3) 0 0; display: flex; flex-direction: column; gap: var(--space-3); }
.answer {
  border-radius: var(--radius-md);
  border-left: 5px solid;
  padding: var(--space-3) var(--space-4);
}
.answer--ok { background: var(--color-success-bg); border-color: var(--color-success); }
.answer--ko { background: var(--color-danger-bg); border-color: var(--color-danger); }
.answer-head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-3); }
.answer-detail { font-size: 0.9rem; margin: var(--space-2) 0 0; }
.answer-label { font-weight: 700; color: var(--color-danger-dark); margin-right: var(--space-1); }
.answer-label--good { color: var(--color-success-dark); }
</style>

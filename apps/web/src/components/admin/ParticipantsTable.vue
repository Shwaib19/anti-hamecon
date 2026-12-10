<script setup>
defineProps({
  participants: { type: Array, required: true },
  selectedId: { type: Number, default: null }
});
const emit = defineEmits(["select"]);

function scoreTone(p) {
  if (p.score === null) return "badge-neutral";
  const ratio = p.score / p.total;
  if (ratio >= 0.85) return "badge-success";
  if (ratio >= 0.6) return "badge-warn";
  return "badge-danger";
}
</script>

<template>
  <table class="participants-table">
    <thead>
      <tr>
        <th scope="col">Prénom / pseudo</th>
        <th scope="col">Club / fonction</th>
        <th scope="col">Score</th>
        <th scope="col">Inscrit le</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="p in participants"
        :key="p.id"
        :class="{ selected: p.id === selectedId }"
        tabindex="0"
        @click="emit('select', p.id)"
        @keydown.enter="emit('select', p.id)"
      >
        <td data-label="Participant"><strong>{{ p.prenomPseudo }}</strong></td>
        <td data-label="Club / fonction">{{ p.clubFonction || "Non renseigné" }}</td>
        <td data-label="Score">
          <span class="badge" :class="scoreTone(p)">
            {{ p.score === null ? "en cours" : `${p.score}/${p.total}` }}
          </span>
        </td>
        <td data-label="Inscrit le" class="text-sm text-muted">{{ new Date(p.createdAt).toLocaleString("fr-FR") }}</td>
      </tr>
      <tr v-if="participants.length === 0">
        <td colspan="4" class="text-muted empty">Aucun participant pour le moment.</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.participants-table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
.participants-table th {
  text-align: left;
  padding: var(--space-3);
  background: var(--navy-900);
  color: #fff;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.participants-table th:first-child { border-top-left-radius: var(--radius-sm); }
.participants-table th:last-child { border-top-right-radius: var(--radius-sm); }
.participants-table td { padding: var(--space-3); border-bottom: 1px solid var(--color-border); }
.participants-table tbody tr { cursor: pointer; }
.participants-table tbody tr:hover { background: var(--color-primary-soft); }
.participants-table tr.selected { background: var(--color-primary-soft); box-shadow: inset 4px 0 0 var(--color-primary); }
.empty { text-align: center; cursor: default; }

@media (max-width: 640px) {
  .participants-table thead { display: none; }
  .participants-table, .participants-table tbody { display: block; }
  .participants-table tr {
    display: block;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    margin-bottom: var(--space-3);
    padding: var(--space-2) var(--space-3);
    background: var(--color-surface);
  }
  .participants-table td {
    display: flex;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-2) 0;
    border-bottom: none;
  }
  .participants-table td::before {
    content: attr(data-label);
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--color-text-muted);
  }
  .participants-table td[colspan] { display: block; }
  .participants-table td[colspan]::before { content: none; }
}
</style>

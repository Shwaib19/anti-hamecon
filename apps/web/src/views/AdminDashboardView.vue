<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { api } from "../api/client.js";
import AlertBox from "../components/AlertBox.vue";
import ParticipantsTable from "../components/admin/ParticipantsTable.vue";
import ParticipantDetail from "../components/admin/ParticipantDetail.vue";

const router = useRouter();
const participants = ref([]);
const stats = ref(null);
const selectedId = ref(null);
const detail = ref(null);
const detailEl = ref(null);
const loading = ref(true);
const error = ref("");

const REFRESH_MS = 10_000;
let timer = null;

onMounted(() => {
  load();
  timer = setInterval(() => load({ silent: true }), REFRESH_MS);
});
onBeforeUnmount(() => clearInterval(timer));

function handleError(err) {
  if (err.status === 401) {
    router.replace({ name: "admin-login" });
    return;
  }
  error.value = err.message;
}

// silent : actualisation automatique, sans écran de chargement ni message d'erreur parasite.
async function load({ silent = false } = {}) {
  if (!silent) {
    loading.value = true;
    error.value = "";
  }
  try {
    [participants.value, stats.value] = await Promise.all([api.adminParticipants(), api.adminStats()]);
    if (silent) error.value = "";
  } catch (err) {
    if (!silent || err.status === 401) handleError(err);
  } finally {
    if (!silent) loading.value = false;
  }
}

async function clearData() {
  if (!window.confirm("Supprimer définitivement TOUS les participants et leurs réponses ? Cette action est irréversible.")) return;
  try {
    await api.adminClearData();
    closeDetail();
    await load({ silent: true });
  } catch (err) {
    handleError(err);
  }
}

async function selectParticipant(id) {
  selectedId.value = id;
  try {
    detail.value = await api.adminParticipantDetail(id);
    await nextTick();
    detailEl.value?.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    handleError(err);
  }
}

function closeDetail() {
  detail.value = null;
  selectedId.value = null;
}

async function logout() {
  await api.adminLogout();
  router.replace({ name: "admin-login" });
}

const successRate = computed(() => {
  if (!stats.value) return null;
  const answered = stats.value.perScenario.reduce((sum, s) => sum + s.answered, 0);
  const failed = stats.value.perScenario.reduce((sum, s) => sum + s.failed, 0);
  return answered > 0 ? Math.round((1 - failed / answered) * 100) : null;
});

const hardest = computed(() =>
  (stats.value?.perScenario ?? [])
    .filter((s) => s.answered > 0)
    .sort((a, b) => b.failRate - a.failRate)
);

function rateTone(rate) {
  if (rate >= 0.5) return "danger";
  if (rate >= 0.25) return "warn";
  return "ok";
}
</script>

<template>
  <div class="page page--wide">
    <div class="header-row">
      <h1>Tableau de bord</h1>
      <div class="header-actions">
        <button type="button" class="btn btn-secondary btn-auto" @click="clearData">Vider la base</button>
        <button type="button" class="btn btn-secondary btn-auto" @click="logout">Déconnexion</button>
      </div>
    </div>

    <AlertBox v-if="error">{{ error }}</AlertBox>
    <p v-else-if="loading" class="text-muted">Chargement…</p>

    <template v-else>
      <section v-if="stats" class="stats" aria-label="Statistiques globales">
        <div class="stat stat--blue">
          <span class="stat-value">{{ stats.completedParticipants }}</span>
          <span class="stat-label">tests terminés</span>
          <span class="stat-note">sur {{ stats.totalParticipants }} inscrits</span>
        </div>
        <div class="stat stat--amber">
          <span class="stat-value">{{ stats.averageScore ?? "n/a" }}<small v-if="stats.averageScore !== null">/{{ stats.totalScenarios }}</small></span>
          <span class="stat-label">score moyen</span>
        </div>
        <div class="stat stat--green">
          <span class="stat-value">{{ successRate === null ? "n/a" : `${successRate}%` }}</span>
          <span class="stat-label">de bonnes réponses</span>
        </div>
      </section>

      <section class="card block">
        <h2>Questions les plus ratées</h2>
        <p v-if="hardest.length === 0" class="text-muted">Pas encore de données : aucun test terminé.</p>
        <ul v-else class="hard-list">
          <li v-for="s in hardest" :key="s.scenarioId" class="hard">
            <div class="hard-head">
              <span class="hard-title"><strong>{{ s.categorie }}</strong> <span class="text-muted text-sm">· {{ s.canal }}</span></span>
              <span class="hard-count text-sm">{{ s.failed }}/{{ s.answered }} ratées ({{ Math.round(s.failRate * 100) }}%)</span>
            </div>
            <div class="hard-track" role="img" :aria-label="`${Math.round(s.failRate * 100)}% d'échec`">
              <div class="hard-fill" :class="`hard-fill--${rateTone(s.failRate)}`" :style="{ width: `${Math.max(s.failRate * 100, 2)}%` }" />
            </div>
          </li>
        </ul>
      </section>

      <section class="card block">
        <h2>Participants</h2>
        <ParticipantsTable :participants="participants" :selected-id="selectedId" @select="selectParticipant" />
      </section>

      <section v-if="detail" ref="detailEl" class="card block detail-block">
        <ParticipantDetail :participant="detail" @close="closeDetail" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.header-row { display: flex; justify-content: space-between; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4); }
.header-row h1 { margin: 0; }
.header-actions { display: flex; gap: var(--space-2); flex-wrap: wrap; }

.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); margin-bottom: var(--space-4); }
.stat {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  border-top: 5px solid var(--stat-color);
  padding: var(--space-3) var(--space-4);
  box-shadow: var(--shadow-card);
}
.stat--blue { --stat-color: var(--color-primary); }
.stat--amber { --stat-color: var(--color-accent); }
.stat--green { --stat-color: var(--color-success); }
.stat-value { font-size: 2rem; font-weight: 800; line-height: 1.1; color: var(--navy-900); }
.stat-value small { font-size: 1rem; color: var(--color-text-muted); font-weight: 600; }
.stat-label { font-size: 0.85rem; font-weight: 600; color: var(--color-text-muted); }
.stat-note { font-size: 0.78rem; color: var(--color-text-muted); }

.block { margin-bottom: var(--space-4); }

.hard-list { list-style: none; margin: var(--space-3) 0 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-4); }
.hard-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-1) var(--space-3); margin-bottom: var(--space-2); }
.hard-track { height: 10px; background: var(--color-bg); border-radius: 999px; overflow: hidden; }
.hard-fill { height: 100%; border-radius: 999px; }
.hard-fill--danger { background: var(--color-danger); }
.hard-fill--warn { background: var(--color-accent); }
.hard-fill--ok { background: var(--color-success); }

.detail-block { border-top: 6px solid var(--color-primary); scroll-margin-top: calc(var(--header-height) + var(--space-3)); }

@media (max-width: 520px) {
  .stats { grid-template-columns: 1fr; }
}
</style>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useQuizStore } from "../stores/quiz.js";
import AlertBox from "../components/AlertBox.vue";

const router = useRouter();
const quiz = useQuizStore();

const prenomPseudo = ref("");
const clubFonction = ref("");
const loading = ref(false);
const error = ref("");

async function start() {
  error.value = "";
  if (!prenomPseudo.value.trim()) {
    error.value = "Merci de renseigner un prénom ou un pseudo.";
    return;
  }
  loading.value = true;
  try {
    quiz.reset();
    await quiz.register(prenomPseudo.value, clubFonction.value);
    router.push({ name: "scenario", params: { step: 1 } });
  } catch (err) {
    error.value = err.message || "Une erreur est survenue, merci de réessayer.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="hero on-dark">
    <div class="hero-inner">
      <p class="hero-eyebrow">Exercice de sensibilisation · Lions &amp; LEO · JIL</p>
      <h1>Test anti-hameçonnage</h1>
      <p class="hero-tagline">Saurez-vous repérer les pièges ?</p>
      <p class="hero-text">
        Vous allez examiner des messages (e-mails, SMS, WhatsApp, réseaux sociaux) tels que les Lions et
        LEO en reçoivent vraiment. Pour chacun, <strong>choisissez la bonne réaction</strong> parmi 4
        propositions.
      </p>
      <ul class="hero-chips">
        <li>9 messages</li>
        <li>4 réactions possibles</li>
        <li>8 à 10 minutes</li>
      </ul>
    </div>
  </section>

  <div class="page form-page">
    <div class="card">
      <h2>Avant de commencer</h2>

      <form @submit.prevent="start">
        <div class="field">
          <label for="prenom">Prénom ou pseudo</label>
          <input id="prenom" v-model="prenomPseudo" type="text" autocomplete="off" placeholder="Ex : Awa ou LeoAwa" />
          <p class="field-hint">Pas besoin de votre nom de famille : un prénom ou un pseudo suffit.</p>
        </div>

        <div class="field">
          <label for="club">Club / fonction (facultatif)</label>
          <input id="club" v-model="clubFonction" type="text" autocomplete="off" placeholder="Ex : Lions Ouaga, secrétaire" />
        </div>

        <AlertBox v-if="error">{{ error }}</AlertBox>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? "Un instant…" : "Commencer le test" }}
        </button>
      </form>

      <p class="legal text-sm text-muted">
        Exercice de sensibilisation. Tous les expéditeurs, liens, numéros et personnages sont fictifs. En
        vous inscrivant, vous acceptez que votre prénom ou pseudo, votre club et vos réponses soient
        enregistrés et visibles par l'animateur de l'exercice. Aucun nom de famille, aucun numéro, aucun
        mot de passe n'est demandé.
      </p>
    </div>
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(160deg, var(--navy-900) 0%, var(--navy-800) 55%, var(--color-primary) 140%);
  color: var(--color-text-on-dark);
  padding: var(--space-6) var(--space-4) calc(var(--space-8) + var(--space-5));
}
.hero-inner { max-width: var(--max-width); margin: 0 auto; }
.hero-eyebrow {
  color: var(--color-accent);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--space-3);
}
.hero h1 { font-size: 2rem; color: #fff; margin-bottom: var(--space-2); }
.hero-tagline { font-size: 1.2rem; font-weight: 700; color: var(--color-accent); margin-bottom: var(--space-3); }
.hero-text { color: var(--color-text-on-dark-muted); margin-bottom: var(--space-4); }
.hero-text strong { color: #fff; }
.hero-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: var(--space-2); }
.hero-chips li {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
  padding: 0.25rem 0.8rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.form-page { margin-top: calc(-1 * var(--space-8)); position: relative; padding-top: 0; }
.legal { margin: var(--space-4) 0 0; padding-top: var(--space-4); border-top: 1px solid var(--color-border); }

@media (min-width: 700px) {
  .hero h1 { font-size: 2.5rem; }
}
</style>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { api } from "../api/client.js";
import AlertBox from "../components/AlertBox.vue";

const router = useRouter();
const password = ref("");
const error = ref("");
const loading = ref(false);
const checking = ref(true);

onMounted(async () => {
  try {
    const { authenticated } = await api.adminSession();
    if (authenticated) {
      router.replace({ name: "admin-dashboard" });
      return;
    }
  } catch {
    // on affiche simplement le formulaire
  }
  checking.value = false;
});

async function login() {
  error.value = "";
  loading.value = true;
  try {
    await api.adminLogin(password.value);
    router.push({ name: "admin-dashboard" });
  } catch (err) {
    error.value = err.message || "Connexion impossible.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div v-if="!checking" class="page">
    <div class="card login">
      <h1>Espace administrateur</h1>
      <p class="text-muted">Accès réservé à l'animateur de l'exercice.</p>
      <form @submit.prevent="login">
        <div class="field">
          <label for="password">Mot de passe</label>
          <input id="password" v-model="password" type="password" autocomplete="current-password" />
        </div>
        <AlertBox v-if="error">{{ error }}</AlertBox>
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? "Connexion…" : "Se connecter" }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login { border-top: 6px solid var(--color-accent); }
</style>

<script setup>
import PeopleCredit from "./PeopleCredit.vue";
</script>

<template>
  <footer class="app-footer on-dark">
    <div class="footer-inner">
      <PeopleCredit />
      <div class="footer-bottom">
        <span>Exercice de sensibilisation · Lions &amp; LEO · JIL, Burkina Faso. Exemples fictifs.</span>
        <router-link to="/about" class="footer-link">À propos</router-link>
      </div>
      <p class="footer-host">Hébergé chez
        <a href="https://gurrensoftware.com/" target="_blank" rel="noopener" class="footer-link footer-host-link">Gurrensoftware</a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: var(--navy-900);
  color: var(--color-text-on-dark-muted);
  font-size: 0.85rem;
  border-top: 4px solid var(--color-accent);
}
.footer-inner {
  max-width: var(--max-width-wide);
  margin: 0 auto;
  padding: var(--space-5) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 0.8rem;
}
.footer-host {
  align-self: center;
  width: 100%;
  margin: calc(var(--space-2) * -1) 0 0;
  text-align: center;
  font-size: 0.72rem;
  opacity: 0.7;
}
.footer-link { color: var(--color-text-on-dark-muted); }
.footer-link:hover { color: #fff; }
.footer-host-link { text-decoration: underline; }
</style>

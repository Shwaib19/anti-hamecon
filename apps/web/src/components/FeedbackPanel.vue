<script setup>
import { computed } from "vue";
import { splitUrl } from "../utils/url.js";

const props = defineProps({
  scenario: { type: Object, required: true },
  selected: { type: Number, required: true },
  soft: { type: Boolean, default: false }
});

const chosen = computed(() => props.scenario.options[props.selected]);
const good = computed(() => props.scenario.options.find((o) => o.correct));
const isCorrect = computed(() => Boolean(chosen.value?.correct));
const isTrap = computed(() => props.scenario.verdict === "piege");

const hasLinkCheck = computed(() => Boolean(props.scenario.lienTexte && props.scenario.lienReel));
const linkMatches = computed(() => props.scenario.lienTexte === props.scenario.lienReel);
const shownParts = computed(() => splitUrl(props.scenario.lienTexte));
const realParts = computed(() => splitUrl(props.scenario.lienReel));
</script>

<template>
  <section class="fb" :class="[isCorrect ? 'fb--ok' : 'fb--ko', { 'fb--soft': soft }]">
    <div class="fb-banner">
      <span class="fb-icon" aria-hidden="true">{{ isCorrect ? "✓" : "✗" }}</span>
      <div class="fb-banner-text">
        <h3 class="fb-title">{{ isCorrect ? "Bonne réaction !" : "Pas tout à fait…" }}</h3>
        <div class="fb-tags">
          <span class="badge" :class="isTrap ? 'badge-danger' : 'badge-success'">
            {{ isTrap ? "Ce message était un piège" : "Ce message était légitime" }}
          </span>
                  </div>
      </div>
    </div>

    <div class="fb-body">
      <p class="fb-why">{{ chosen.why }}</p>

      <p v-if="!isCorrect" class="fb-good">
        <span class="fb-good-label">La bonne réaction :</span>
        <strong>{{ good.text }}</strong>
      </p>

      <p class="fb-lecon"><span aria-hidden="true">💡</span> {{ scenario.lecon }}</p>

      <details class="fb-more">
        <summary>Voir les détails</summary>

        <div v-if="hasLinkCheck" class="fb-link" :class="linkMatches ? 'fb-link--ok' : 'fb-link--ko'">
          <div class="lk-row">
            <span class="lk-label">Lien affiché</span>
            <code class="lk-url">
              <template v-if="shownParts">
                <span class="lk-muted">{{ shownParts.scheme }}</span><strong>{{ shownParts.host }}</strong><span class="lk-muted">{{ shownParts.rest }}</span>
              </template>
              <template v-else>{{ scenario.lienTexte }}</template>
            </code>
          </div>
          <div class="lk-row">
            <span class="lk-label">Destination réelle</span>
            <code class="lk-url lk-url--real">
              <template v-if="realParts">
                <span class="lk-muted">{{ realParts.scheme }}</span><strong class="lk-host">{{ realParts.host }}</strong><span class="lk-muted">{{ realParts.rest }}</span>
              </template>
              <template v-else>{{ scenario.lienReel }}</template>
            </code>
          </div>
          <p class="lk-verdict">
            {{ linkMatches ? "✓ Même adresse : le lien est cohérent." : "✗ Adresses différentes : signe de piège. Regardez le nom de domaine, en gras." }}
          </p>
        </div>

        <h4 class="fb-sub">{{ isTrap ? "Signaux d'alerte" : "Ce qui rend ce message fiable" }}</h4>
        <ul class="fb-flags">
          <li v-for="(flag, i) in scenario.flags" :key="i">{{ flag }}</li>
        </ul>

        <p v-if="scenario.explication" class="fb-expl">{{ scenario.explication }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.fb {
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 2px solid;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}
.fb--ok { border-color: var(--color-success); }
.fb--ko { border-color: var(--color-danger); }

.fb-banner {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  color: #fff;
}
.fb--ok .fb-banner { background: var(--color-success-dark); }
.fb--ko .fb-banner { background: var(--color-danger); }

.fb-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 800;
}
.fb-title { font-size: 1.2rem; margin: 0 0 var(--space-2); }
.fb-tags { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
.fb-banner .badge { background: #fff; }

.fb-body { padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-3); }

.fb-body > p { margin: 0; }
.fb-why { font-size: 0.95rem; }
.fb-good { font-size: 0.95rem; }
.fb-good-label { color: var(--color-success-dark); font-weight: 700; margin-right: var(--space-1); }
.fb-lecon {
  background: var(--color-primary-soft);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  font-weight: 600;
  font-size: 0.95rem;
}

.fb-more { font-size: 0.92rem; }
.fb-more summary { cursor: pointer; font-weight: 700; color: var(--color-primary); padding: var(--space-1) 0; }
.fb-more[open] summary { margin-bottom: var(--space-3); }
.fb-sub { font-size: 0.9rem; margin: var(--space-3) 0 var(--space-2); }
.fb-flags { margin: 0; padding-left: 1.2rem; }
.fb-flags li { margin-bottom: var(--space-1); }
.fb-expl { margin: var(--space-3) 0 0; color: var(--color-text-muted); }

.fb-link { border-left: 4px solid; border-radius: var(--radius-md); padding: var(--space-3); display: flex; flex-direction: column; gap: var(--space-2); }
.fb-link--ok { border-left-color: var(--color-success); background: var(--color-success-bg); }
.fb-link--ko { border-left-color: var(--color-danger); background: var(--color-danger-bg); }

.lk-label { display: block; font-size: 0.8rem; font-weight: 700; color: var(--color-text-muted); margin-bottom: var(--space-1); }
.lk-url {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.4rem 0.6rem;
  overflow-wrap: anywhere;
}
.lk-muted { color: var(--color-text-muted); }
.fb-link--ko .lk-host { color: var(--color-danger-dark); text-decoration: underline wavy var(--color-danger); text-underline-offset: 3px; }
.fb-link--ok .lk-host { color: var(--color-success-dark); }
.lk-verdict { font-weight: 700; font-size: 0.9rem; margin: 0; }
.fb-link--ok .lk-verdict { color: var(--color-success-dark); }
.fb-link--ko .lk-verdict { color: var(--color-danger-dark); }

/* Variante douce : pour la relecture, sans grands aplats de couleur */
.fb--soft { border-width: 1px; border-color: var(--color-border); box-shadow: none; }
.fb--soft .fb-banner { color: var(--color-text); }
.fb--soft.fb--ok .fb-banner { background: var(--color-success-bg); }
.fb--soft.fb--ko .fb-banner { background: var(--color-danger-bg); }
.fb--soft .fb-icon { color: #fff; background: var(--color-success); }
.fb--soft.fb--ko .fb-icon { background: var(--color-danger); }
.fb--soft .fb-title { color: var(--color-text); }
</style>

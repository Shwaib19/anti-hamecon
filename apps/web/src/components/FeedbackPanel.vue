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
          <span class="fb-categorie">{{ scenario.categorie }}</span>
        </div>
      </div>
    </div>

    <div class="fb-body">
      <div class="fb-block fb-why">
        <h4>{{ isCorrect ? "Pourquoi c'est la bonne réaction" : "Pourquoi ce n'est pas la bonne réaction" }}</h4>
        <p>{{ chosen.why }}</p>
      </div>

      <div v-if="!isCorrect" class="fb-block fb-good">
        <h4>La bonne réaction</h4>
        <p><strong>{{ good.text }}</strong></p>
        <p>{{ good.why }}</p>
      </div>

      <div v-if="hasLinkCheck" class="fb-block fb-link" :class="linkMatches ? 'fb-link--ok' : 'fb-link--ko'">
        <h4>Le lien, vu de près</h4>

        <div class="lk-row">
          <span class="lk-label">Ce que vous voyez dans le message</span>
          <code class="lk-url">
            <template v-if="shownParts">
              <span class="lk-muted">{{ shownParts.scheme }}</span><strong>{{ shownParts.host }}</strong><span class="lk-muted">{{ shownParts.rest }}</span>
            </template>
            <template v-else>{{ scenario.lienTexte }}</template>
          </code>
        </div>

        <div class="lk-arrow" aria-hidden="true">↓ en réalité, il mène vers</div>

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
          {{ linkMatches ? "✓ Même adresse : le lien est cohérent." : "✗ Adresses différentes : c'est un signe de piège. Regardez toujours le nom de domaine, en gras." }}
        </p>
      </div>

      <div class="fb-block" :class="isTrap ? 'fb-flags-trap' : 'fb-flags-safe'">
        <h4>{{ isTrap ? "Signaux d'alerte à repérer" : "Ce qui rend ce message fiable" }}</h4>
        <ul>
          <li v-for="(flag, i) in scenario.flags" :key="i">{{ flag }}</li>
        </ul>
      </div>

      <div class="fb-block fb-lecon">
        <h4>À retenir</h4>
        <p>{{ scenario.lecon }}</p>
      </div>

      <details class="fb-more">
        <summary>Pour aller plus loin</summary>
        <p>{{ scenario.explication }}</p>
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
.fb-categorie { font-size: 0.82rem; opacity: 0.92; }
.fb-banner .badge { background: #fff; }

.fb-body { padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-3); }

.fb-block {
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  border-left: 5px solid;
}
.fb-block h4 { margin-bottom: var(--space-2); }
.fb-block p:last-child, .fb-block ul:last-child { margin-bottom: 0; }
.fb-block ul { margin: 0; padding-left: 1.2rem; font-size: 0.92rem; }
.fb-block li { margin-bottom: var(--space-1); }

.fb-why { background: var(--color-bg); border-color: var(--color-border-strong); }
.fb--ok .fb-why { background: var(--color-success-bg); border-color: var(--color-success); }
.fb--ok .fb-why h4 { color: var(--color-success-dark); }
.fb--ko .fb-why { background: var(--color-danger-bg); border-color: var(--color-danger); }
.fb--ko .fb-why h4 { color: var(--color-danger-dark); }

.fb-good { background: var(--color-success-bg); border-color: var(--color-success); }
.fb-good h4 { color: var(--color-success-dark); }

.fb-link { border-color: var(--color-border-strong); }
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
.lk-arrow {
  text-align: center;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-text-muted);
  margin: var(--space-2) 0;
}
.fb-link--ko .lk-host { color: var(--color-danger-dark); text-decoration: underline wavy var(--color-danger); text-underline-offset: 3px; }
.fb-link--ok .lk-host { color: var(--color-success-dark); }
.lk-verdict { font-weight: 700; font-size: 0.9rem; margin: var(--space-3) 0 0; }
.fb-link--ok .lk-verdict { color: var(--color-success-dark); }
.fb-link--ko .lk-verdict { color: var(--color-danger-dark); }

.fb-flags-trap { background: var(--color-accent-soft); border-color: var(--color-accent); }
.fb-flags-trap h4 { color: #7a5200; }
.fb-flags-safe { background: var(--color-success-bg); border-color: var(--color-success); }
.fb-flags-safe h4 { color: var(--color-success-dark); }

.fb-lecon { background: var(--color-primary-soft); border-color: var(--color-primary); }
.fb-lecon h4 { color: var(--color-primary-dark); }
.fb-lecon p { font-weight: 600; }

.fb-more {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-2) var(--space-4);
  font-size: 0.92rem;
}
.fb-more summary { cursor: pointer; font-weight: 700; color: var(--color-primary); padding: var(--space-2) 0; }
.fb-more p { margin: var(--space-2) 0; color: var(--color-text-muted); }

/* Variante douce : pour la relecture, sans grands aplats de couleur */
.fb--soft { border-width: 1px; border-color: var(--color-border); box-shadow: none; }
.fb--soft .fb-banner { color: var(--color-text); }
.fb--soft.fb--ok .fb-banner { background: var(--color-success-bg); }
.fb--soft.fb--ko .fb-banner { background: var(--color-danger-bg); }
.fb--soft .fb-icon { color: #fff; background: var(--color-success); }
.fb--soft.fb--ko .fb-icon { background: var(--color-danger); }
.fb--soft .fb-title { color: var(--color-text); }
.fb--soft .fb-why,
.fb--soft.fb--ok .fb-why,
.fb--soft.fb--ko .fb-why { background: var(--color-bg); border-color: var(--color-border-strong); }
.fb--soft .fb-why h4,
.fb--soft.fb--ok .fb-why h4,
.fb--soft.fb--ko .fb-why h4 { color: var(--color-text-muted); }
</style>

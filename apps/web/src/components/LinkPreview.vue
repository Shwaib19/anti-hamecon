<script setup>
import { computed, ref, useId } from "vue";
import { splitUrl } from "../utils/url.js";

const props = defineProps({
  display: { type: String, required: true },
  real: { type: String, default: null },
  attachment: { type: Boolean, default: false }
});

const open = ref(false);
const previewId = useId();
const parts = computed(() => splitUrl(props.real));
</script>

<template>
  <div class="lp">
    <button
      v-if="real"
      type="button"
      class="lp-trigger"
      :class="attachment ? 'lp-trigger--file' : 'lp-trigger--url'"
      :aria-expanded="open"
      :aria-controls="previewId"
      @click="open = !open"
    >
      {{ display }}
    </button>
    <span v-else class="lp-trigger" :class="attachment ? 'lp-trigger--file' : 'lp-trigger--url'">{{ display }}</span>

    <p v-if="real && !open" class="lp-hint">Touchez le lien pour voir où il mène, sans l'ouvrir.</p>

    <div v-if="real && open" :id="previewId" class="lp-preview" role="status">
      <span class="lp-caption">{{ attachment ? "Ce fichier est en réalité un lien vers :" : "Ce lien mène vers :" }}</span>
      <code class="lp-url">
        <template v-if="parts">
          <span class="lp-scheme">{{ parts.scheme }}</span><strong class="lp-host">{{ parts.host }}</strong><span class="lp-rest">{{ parts.rest }}</span>
        </template>
        <template v-else>{{ real }}</template>
      </code>
    </div>
  </div>
</template>

<style scoped>
.lp { margin-bottom: var(--space-3); }

.lp-trigger {
  display: inline-block;
  max-width: 100%;
  font: inherit;
  text-align: left;
  overflow-wrap: anywhere;
}
button.lp-trigger { cursor: pointer; }

.lp-trigger--url {
  color: #1a73e8;
  text-decoration: underline;
  background: none;
  border: none;
  padding: 0;
}
.lp-trigger--file {
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  padding: 0.4rem 0.7rem;
  font-size: 0.9rem;
}
button.lp-trigger--file:hover { border-color: var(--color-primary); background: var(--color-primary-soft); }

.lp-hint {
  margin: var(--space-2) 0 0;
  font-size: 0.78rem;
  color: var(--color-text-muted);
}

.lp-preview {
  margin-top: var(--space-2);
  background: var(--navy-900);
  color: #fff;
  border-radius: var(--radius-sm);
  padding: 0.55rem 0.8rem;
}
.lp-caption { display: block; font-size: 0.75rem; color: var(--color-text-on-dark-muted); margin-bottom: 0.2rem; }
.lp-url { font-family: var(--font-mono); font-size: 0.85rem; overflow-wrap: anywhere; }
.lp-scheme, .lp-rest { color: var(--color-text-on-dark-muted); }
.lp-host { color: var(--color-accent); }
</style>

<script setup>
import { computed } from "vue";
import LinkPreview from "./LinkPreview.vue";

const props = defineProps({
  scenario: { type: Object, required: true }
});

const channel = computed(() => {
  const canal = props.scenario.canal.toLowerCase();
  if (canal.includes("whatsapp")) return "whatsapp";
  if (canal.includes("sms")) return "sms";
  return "email";
});

const initial = computed(() => {
  const match = props.scenario.fromName.match(/[\p{L}\p{N}]/u);
  return match ? match[0].toUpperCase() : "?";
});

const isUrl = computed(() => /^https?:\/\//.test(props.scenario.lienTexte || ""));

const linkLabel = computed(() => {
  const text = props.scenario.lienTexte || "";
  if (isUrl.value || text.startsWith("📎")) return text;
  return `📎 ${text}`;
});
</script>

<template>
  <article class="msg" :class="`msg--${channel}`" :aria-label="`Message reçu par ${scenario.canal}`">
    <header class="msg-bar">
      <span class="msg-dot" aria-hidden="true" />
      {{ scenario.canal }}
    </header>

    <div v-if="channel === 'email'" class="msg-body email">
      <h3 v-if="scenario.sujet" class="email-subject">{{ scenario.sujet }}</h3>
      <div class="email-head">
        <span class="email-avatar" aria-hidden="true">{{ initial }}</span>
        <div>
          <strong>{{ scenario.fromName }}</strong>
          <div class="email-addr">&lt;{{ scenario.from }}&gt;</div>
        </div>
      </div>
      <p class="msg-text">{{ scenario.corps }}</p>
      <LinkPreview v-if="scenario.lienTexte" :display="linkLabel" :real="scenario.lienReel" :attachment="!isUrl" />
    </div>

    <div v-else-if="channel === 'sms'" class="msg-body sms">
      <div class="sms-sender">{{ scenario.fromName }}</div>
      <div class="bubble">
        <p class="msg-text">{{ scenario.corps }}</p>
        <LinkPreview v-if="scenario.lienTexte" :display="linkLabel" :real="scenario.lienReel" :attachment="!isUrl" />
      </div>
    </div>

    <div v-else class="msg-body wa">
      <div class="bubble">
        <div class="wa-sender">{{ scenario.fromName }}</div>
        <div class="wa-number">{{ scenario.from }}</div>
        <p class="msg-text">{{ scenario.corps }}</p>
        <LinkPreview v-if="scenario.lienTexte" :display="linkLabel" :real="scenario.lienReel" :attachment="!isUrl" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.msg {
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-card);
  background: var(--color-surface);
}

.msg-bar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.45rem var(--space-4);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.msg-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
}
.msg--email .msg-bar { background: var(--channel-email); }
.msg--sms .msg-bar { background: var(--channel-sms); }
.msg--whatsapp .msg-bar { background: var(--channel-whatsapp); }

.msg-body { padding: var(--space-4); }
.msg-text { white-space: pre-line; margin-bottom: var(--space-3); overflow-wrap: anywhere; }

/* E-mail */
.email-subject { font-size: 1.1rem; margin-bottom: var(--space-3); }
.email-head {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-bottom: var(--space-3);
  margin-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}
.email-avatar {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}
.email-addr { font-size: 0.85rem; color: var(--color-text-muted); overflow-wrap: anywhere; }

/* SMS */
.sms { background: #f3f4f8; }
.sms-sender {
  text-align: center;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-text-muted);
  margin-bottom: var(--space-2);
}
.sms .bubble {
  background: #e3e5ec;
  border-radius: 18px 18px 18px 4px;
  padding: 0.7rem 1rem 0.2rem;
  max-width: 94%;
}

/* WhatsApp */
.wa { background: #ece5dd; }
.wa .bubble {
  background: #fff;
  border-radius: 0 12px 12px 12px;
  padding: 0.55rem 0.85rem 0.2rem;
  max-width: 94%;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12);
}
.wa-sender { font-weight: 700; color: var(--channel-whatsapp); font-size: 0.92rem; }
.wa-number { font-size: 0.78rem; color: var(--color-text-muted); margin-bottom: var(--space-2); overflow-wrap: anywhere; }

</style>

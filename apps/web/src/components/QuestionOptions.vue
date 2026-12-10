<script setup>
import { computed } from "vue";

const props = defineProps({
  scenario: { type: Object, required: true },
  selected: { type: Number, default: null },
  order: { type: Array, required: true }
});

const emit = defineEmits(["select"]);

const letters = ["A", "B", "C", "D"];

const displayed = computed(() =>
  props.order.map((originalIndex) => ({ originalIndex, option: props.scenario.options[originalIndex] }))
);

function choose(originalIndex) {
  if (props.selected === null) {
    emit("select", originalIndex);
  }
}

function stateOf(option, originalIndex) {
  if (props.selected === null) return "idle";
  if (originalIndex === props.selected) return option.correct ? "ok" : "ko";
  if (option.correct) return "good";
  return "dim";
}

function statusText(state) {
  return { ok: "Votre réponse, correcte", ko: "Votre réponse, incorrecte", good: "Bonne réponse" }[state] || "";
}
</script>

<template>
  <div class="question">
    <h2 class="question-title">{{ scenario.question }}</h2>

    <ul class="options">
      <li v-for="({ option, originalIndex }, position) in displayed" :key="originalIndex">
        <button
          type="button"
          class="option"
          :class="`option--${stateOf(option, originalIndex)}`"
          :disabled="selected !== null"
          @click="choose(originalIndex)"
        >
          <span class="option-letter" aria-hidden="true">{{ letters[position] }}</span>
          <span class="option-text">{{ option.text }}</span>
          <span v-if="statusText(stateOf(option, originalIndex))" class="option-status">
            <span aria-hidden="true">{{ stateOf(option, originalIndex) === "ko" ? "✗" : "✓" }}</span>
            <span class="sr-only">{{ statusText(stateOf(option, originalIndex)) }}</span>
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.question-title { font-size: 1.1rem; margin-bottom: var(--space-4); }
.options { list-style: none; padding: 0; margin: 0; }
.options li { margin-bottom: var(--space-3); }
.options li:last-child { margin-bottom: 0; }

.option {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  text-align: left;
  padding: 0.8rem 1rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 0.95rem;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.option:not(:disabled):hover {
  border-color: var(--color-primary);
  background: var(--color-primary-soft);
}
.option:disabled { cursor: default; }

.option-letter {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary-dark);
  font-weight: 800;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.option-text { flex: 1; padding-top: 2px; }
.option-status { flex-shrink: 0; font-weight: 800; font-size: 1.15rem; padding-top: 1px; }

.option--ok { background: var(--color-success-bg); border-color: var(--color-success); }
.option--ok .option-letter { background: var(--color-success); color: #fff; }
.option--ok .option-status { color: var(--color-success-dark); }

.option--ko { background: var(--color-danger-bg); border-color: var(--color-danger); }
.option--ko .option-letter { background: var(--color-danger); color: #fff; }
.option--ko .option-status { color: var(--color-danger-dark); }

.option--good { border-color: var(--color-success); border-style: dashed; background: var(--color-surface); }
.option--good .option-letter { background: var(--color-success); color: #fff; }
.option--good .option-status { color: var(--color-success-dark); }

.option--dim { opacity: 0.6; }
</style>

<script setup>
defineProps({
  variant: { type: String, default: "error" }
});
</script>

<template>
  <div class="alert" :class="`alert--${variant}`" :role="variant === 'error' ? 'alert' : 'status'">
    <span class="alert-icon" aria-hidden="true">{{ variant === "error" ? "!" : "i" }}</span>
    <div class="alert-text"><slot /></div>
  </div>
</template>

<style scoped>
.alert {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
  border: 1px solid;
  margin-bottom: var(--space-4);
  font-size: 0.92rem;
}
.alert-icon {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.8rem;
  color: #fff;
}
.alert-text { padding-top: 1px; }

.alert--error { background: var(--color-danger-bg); border-color: var(--color-danger-border); color: var(--color-danger-dark); }
.alert--error .alert-icon { background: var(--color-danger); }

.alert--info { background: var(--color-primary-soft); border-color: #b9d0ee; color: var(--color-primary-dark); }
.alert--info .alert-icon { background: var(--color-primary); }
</style>

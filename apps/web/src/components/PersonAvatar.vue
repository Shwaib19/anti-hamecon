<script setup>
import { computed } from "vue";

// Affiche la photo si elle est renseignée, sinon les initiales de la personne.
// Taille et couleur de l'anneau pilotées par --avatar-size et --avatar-ring (définies par le parent).
const props = defineProps({
  person: { type: Object, required: true }
});

const initials = computed(() =>
  props.person.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("")
);
</script>

<template>
  <img v-if="person.photo" :src="person.photo" :alt="person.name" class="avatar" />
  <span v-else class="avatar avatar--initials" role="img" :aria-label="person.name">{{ initials }}</span>
</template>

<style scoped>
.avatar {
  flex: none;
  box-sizing: border-box;
  width: var(--avatar-size, 52px);
  height: var(--avatar-size, 52px);
  border-radius: 50%;
  object-fit: cover;
  border: var(--avatar-border, 2px) solid var(--avatar-ring, var(--color-accent));
  background: var(--color-border);
}
.avatar--initials {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--navy-800), var(--color-primary));
  color: #fff;
  font-weight: 800;
  font-size: calc(var(--avatar-size, 52px) * 0.38);
  letter-spacing: 0.02em;
  line-height: 1;
}
</style>

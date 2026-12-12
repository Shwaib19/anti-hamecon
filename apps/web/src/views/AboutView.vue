<script setup>
import { computed } from "vue";
import { trainer, creator } from "../config/people.js";
import PersonAvatar from "../components/PersonAvatar.vue";

const people = [
  { key: "trainer", person: trainer, accent: "accent" },
  { key: "creator", person: creator, accent: "primary" }
];

function contactLinks(contact = {}) {
  const links = [];
  if (contact.email) links.push({ label: contact.email, href: `mailto:${contact.email}` });
  if (contact.phone) links.push({ label: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, "")}` });
  if (contact.linkedin) links.push({ label: "LinkedIn", href: contact.linkedin });
  return links;
}

const cards = computed(() => people.map((p) => ({ ...p, links: contactLinks(p.person.contact) })));
</script>

<template>
  <div class="page page--wide">
    <h1>À propos de cette plateforme</h1>

    <div class="card purpose">
      <h2>Pourquoi ce test ?</h2>
      <p>
        Les arnaques par message (e-mail, SMS, WhatsApp, réseaux sociaux) visent chaque jour les membres des
        associations. Ce test fait partie d'un exercice de sensibilisation destiné aux Lions &amp; LEO Clubs
        (Burkina Faso) : il permet de s'entraîner, sans risque, à reconnaître les messages frauduleux et à
        adopter les bons réflexes.
      </p>
    </div>

    <div class="people">
      <article v-for="{ key, person, accent, links } in cards" :key="key" class="card person" :class="`person--${accent}`">
        <PersonAvatar :person="person" class="person-photo" />
        <p class="person-role">{{ person.role }}</p>
        <h2>{{ person.name }}</h2>
        <p class="text-muted person-title">
          <template v-if="person.company">
            {{ person.title.replace(person.company.name, "").trim() }}
            <a :href="person.company.url" target="_blank" rel="noopener">{{ person.company.name }}</a>
          </template>
          <template v-else>{{ person.title }}</template>
        </p>
        <p>{{ person.bio }}</p>

        <ul v-if="links.length" class="contact">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" :target="link.href.startsWith('http') ? '_blank' : undefined" rel="noopener">{{ link.label }}</a>
          </li>
        </ul>
      </article>
    </div>

    <router-link to="/" class="btn btn-secondary btn-auto back">← Retour au test</router-link>
  </div>
</template>

<style scoped>
.purpose { margin: var(--space-4) 0; border-left: 6px solid var(--color-primary); }

.people { display: grid; gap: var(--space-4); margin-bottom: var(--space-5); }
.person { border-top: 6px solid var(--person-color); }
.person--primary { --person-color: var(--color-primary); }
.person--accent { --person-color: var(--color-accent); }

.person-photo {
  --avatar-size: 80px;
  --avatar-border: 3px;
  --avatar-ring: var(--person-color);
  margin-bottom: var(--space-3);
}
.person-role {
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: var(--space-1);
}
.person-title { margin-bottom: var(--space-3); }

.contact { list-style: none; margin: var(--space-3) 0 0; padding: var(--space-3) 0 0; border-top: 1px solid var(--color-border); display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-4); }
.contact a { font-weight: 600; overflow-wrap: anywhere; }

@media (min-width: 720px) {
  .people { grid-template-columns: 1fr 1fr; }
}
</style>

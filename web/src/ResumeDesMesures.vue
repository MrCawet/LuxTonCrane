<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AgendaDuMatin from './AgendaDuMatin.vue'
import FatigueDuSoir from './FatigueDuSoir.vue'
import ReleveDuJour from './ReleveDuJour.vue'
import { jourAffiché } from './heuresDuReleve'
import { journéeEnCours } from './journeeEnCours'

// Le jeton reste dans ce navigateur : on ne le saisit qu'une fois.
const TOKEN_STORAGE_KEY = 'jeton'

interface Mesure {
  valeur_lux: number
  instant_ms: number
}

interface Résumé {
  nombre: number
  derniere: Mesure | null
}

const formatDeLHeure = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeStyle: 'short' })

const jeton = ref(localStorage.getItem(TOKEN_STORAGE_KEY))
const jetonSaisi = ref('')
const jetonRefusé = ref(false)
const résumé = ref<Résumé | null>(null)
const erreur = ref<string | null>(null)
const journée = ref<string | null>(null)

async function chargerLeRésumé() {
  if (jeton.value === null) {
    return
  }
  const réponse = await fetch('/api/mesures', {
    headers: { Authorization: `Bearer ${jeton.value}` },
  })
  if (réponse.status === 401) {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    jeton.value = null
    jetonRefusé.value = true
    return
  }
  if (!réponse.ok) {
    erreur.value = `Le serveur a répondu ${réponse.status}.`
    return
  }
  résumé.value = await réponse.json()
  journée.value = await journéeEnCours(new Date(), jeton.value)
}

async function enregistrerLeJeton() {
  const saisi = jetonSaisi.value.trim()
  if (saisi === '') {
    return
  }
  localStorage.setItem(TOKEN_STORAGE_KEY, saisi)
  jeton.value = saisi
  jetonSaisi.value = ''
  jetonRefusé.value = false
  await chargerLeRésumé()
}

function heureDe(mesure: Mesure): string {
  const instant = new Date(mesure.instant_ms)
  return formatDeLHeure.format(instant)
}

onMounted(chargerLeRésumé)
</script>

<template>
  <main class="mx-auto max-w-2xl px-4 py-6 font-sans text-lg leading-relaxed text-dracula-foreground">
    <header class="mb-6 flex items-baseline justify-between gap-3">
      <h1 class="text-2xl font-semibold text-dracula-purple">LuxTonCrane</h1>
      <p v-if="journée !== null" aria-label="Journée en cours" class="text-xl">{{ jourAffiché(journée) }}</p>
    </header>

    <form v-if="jeton === null" class="flex flex-col gap-3" @submit.prevent="enregistrerLeJeton">
      <p v-if="jetonRefusé" class="text-dracula-red">Jeton refusé par le serveur.</p>
      <label for="jeton">Jeton du serveur</label>
      <input id="jeton" v-model="jetonSaisi" type="password" class="rounded-lg border border-dracula-comment bg-dracula-background p-3" />
      <button type="submit" class="rounded-lg bg-dracula-purple p-3 font-semibold text-dracula-background">Enregistrer</button>
    </form>

    <p v-else-if="erreur !== null" class="text-dracula-red">{{ erreur }}</p>

    <section v-else-if="résumé !== null" class="flex flex-col gap-2 rounded-2xl bg-dracula-current-line p-5">
      <p>{{ résumé.nombre }} mesures reçues</p>
      <p v-if="résumé.derniere !== null">
        Dernière : {{ résumé.derniere.valeur_lux }} lx, le {{ heureDe(résumé.derniere) }}
      </p>
    </section>

    <template v-if="jeton !== null && erreur === null">
      <AgendaDuMatin :jeton="jeton" class="mt-8" />
      <FatigueDuSoir :jeton="jeton" class="mt-8" />
      <ReleveDuJour :jeton="jeton" class="mt-8" />
    </template>
  </main>
</template>

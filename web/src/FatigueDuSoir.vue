<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import ChoixDuNiveau from './ChoixDuNiveau.vue'
import RoueDeLHeure from './RoueDeLHeure.vue'
import SaisieEnregistree, { type LigneEnregistrée } from './SaisieEnregistree.vue'
import { FATIGUE, titreDuNiveau } from './echellesDuSommeil'
import { jourAffiché, jourLocal } from './heuresDuReleve'
import { journéeEnCours } from './journeeEnCours'

const props = defineProps<{ jeton: string }>()

// La fatigue de la journée en cours, le même jour que la nuit qui l'a précédée ; aujourd'hui tant qu'elle n'est pas connue.
const jour = ref(jourLocal(new Date()))

interface JournéeJson {
  fatigue: string
  /** `HH:MM` ; nulle pour une journée notée avant que la page la demande, absente tant que le serveur livré ne la connaît pas. */
  prise_de_melatonine?: string | null
}

const fatigue = ref('')
const priseDeMélatonine = ref('21:00')
/** Vraie une fois la prise enregistrée ou retrouvée : la page l'affiche en valeur. */
const priseDeMélatonineNotée = ref(false)
const message = ref<string | null>(null)
/** Faux une fois la fatigue enregistrée ou retrouvée : la page l'affiche en valeur. */
const enModification = ref(true)

const journéeEnregistrée = computed<LigneEnregistrée[]>(() => {
  const lignes = [{ libellé: 'Fatigue de la journée', valeur: titreDuNiveau(FATIGUE, fatigue.value) }]
  if (priseDeMélatonineNotée.value) {
    lignes.push({ libellé: 'Prise de mélatonine', valeur: priseDeMélatonine.value })
  }
  return lignes
})

function entêtes(): HeadersInit {
  return { Authorization: `Bearer ${props.jeton}` }
}

async function chargerLaFatigue() {
  jour.value = await journéeEnCours(new Date(), props.jeton)
  const réponse = await fetch(`/api/journees/${jour.value}`, { headers: entêtes() })
  if (réponse.ok) {
    const journée: JournéeJson = await réponse.json()
    fatigue.value = journée.fatigue
    if (journée.prise_de_melatonine !== undefined && journée.prise_de_melatonine !== null) {
      priseDeMélatonine.value = journée.prise_de_melatonine
      priseDeMélatonineNotée.value = true
    }
    enModification.value = false
  }
}

async function enregistrerLaFatigue() {
  if (fatigue.value === '') {
    message.value = 'Choisis un niveau de fatigue.'
    return
  }
  const réponse = await fetch(`/api/journees/${jour.value}`, {
    method: 'POST',
    headers: entêtes(),
    body: JSON.stringify({ fatigue: fatigue.value, prise_de_melatonine: priseDeMélatonine.value }),
  })
  if (réponse.ok) {
    priseDeMélatonineNotée.value = true
  }
  message.value = réponse.ok ? 'Fatigue enregistrée.' : `La fatigue n'a pas pu être enregistrée : le serveur a répondu ${réponse.status}.`
  enModification.value = !réponse.ok
}

onMounted(chargerLaFatigue)
</script>

<template>
  <section class="flex flex-col gap-5 rounded-2xl bg-dracula-current-line p-5">
    <h2 class="text-2xl font-semibold">Fatigue du soir</h2>
    <p>Journée du {{ jourAffiché(jour) }}</p>
    <SaisieEnregistree
      v-if="!enModification"
      :lignes="journéeEnregistrée"
      @modifier="enModification = true"
    />
    <form v-else class="flex flex-col gap-6" @submit.prevent="enregistrerLaFatigue">
      <ChoixDuNiveau v-model="fatigue" nom="fatigue" titre="Fatigue de la journée" :niveaux="FATIGUE" />
      <RoueDeLHeure v-model="priseDeMélatonine" nom="Mélatonine" :pas-en-minutes="5" />
      <button type="submit" class="rounded-lg bg-dracula-purple p-3 font-semibold text-dracula-background">Enregistrer</button>
    </form>
    <p v-if="message !== null">{{ message }}</p>
  </section>
</template>

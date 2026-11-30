<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import ChoixDuNiveau from './ChoixDuNiveau.vue'
import RoueDeLHeure from './RoueDeLHeure.vue'
import SaisieEnregistree, { type LigneEnregistrée } from './SaisieEnregistree.vue'
import { CONTINUITÉ, ENDORMISSEMENT, titreDuNiveau } from './echellesDuSommeil'
import { erreursDeLAgendaDuMatin } from './erreursDeSaisie'
import { dateDuJour, heureLocale, heuresDeLaNuit, jourAffiché, jourLocal } from './heuresDuReleve'
import { journéeEnCours } from './journeeEnCours'

const props = defineProps<{ jeton: string }>()

interface PerturbationsJson {
  couche_tard: boolean
  reveille_par_les_enfants: boolean
  pensees_stressantes: boolean
  /** Vide sans note. */
  note: string
}

interface NuitJson {
  jour: string
  endormissement: string
  continuite: string
  coucher_ms: number
  lever_ms: number
  /** Absentes tant que le serveur livré ne les connaît pas. */
  perturbations?: PerturbationsJson
}

const CASES_DES_PERTURBATIONS = [
  { champ: 'couche_tard' as const, libellé: 'Couché tard (travail, événement)' },
  { champ: 'reveille_par_les_enfants' as const, libellé: 'Réveillé par les enfants' },
  { champ: 'pensees_stressantes' as const, libellé: 'Pensées stressantes' },
]

const ÉCHELLES = [
  { champ: 'endormissement' as const, titre: 'Endormissement', niveaux: ENDORMISSEMENT },
  { champ: 'continuite' as const, titre: 'Continuité de la nuit', niveaux: CONTINUITÉ },
]

// La nuit se reconnaît à la date du lever : celle de la journée en cours, aujourd'hui tant qu'elle n'est pas connue.
const jour = ref(jourLocal(new Date()))
const veille = computed(() => jourDécalé(-1))
const leMêmeJourLaSemaineDernière = computed(() => jourDécalé(-7))

const choix = ref({ endormissement: '', continuite: '' })
const coucher = ref('23:00')
const lever = ref('07:00')
const perturbations = ref<PerturbationsJson>({
  couche_tard: false,
  reveille_par_les_enfants: false,
  pensees_stressantes: false,
  note: '',
})
const message = ref<string | null>(null)
const erreurs = ref<string[]>([])
/** Faux une fois l'agenda enregistré ou retrouvé : la page l'affiche en valeurs. */
const enModification = ref(true)

const agendaEnregistré = computed<LigneEnregistrée[]>(() => [
  ...ÉCHELLES.map((échelle) => ({
    libellé: échelle.titre,
    valeur: titreDuNiveau(échelle.niveaux, choix.value[échelle.champ]),
  })),
  { libellé: 'Coucher', valeur: coucher.value },
  { libellé: 'Lever', valeur: lever.value },
  ...perturbationsEnregistrées.value,
])

/** Une ligne pour les cases cochées, une pour la note : aucune pour une nuit sans perturbation. */
const perturbationsEnregistrées = computed<LigneEnregistrée[]>(() => {
  const lignes: LigneEnregistrée[] = []
  const casesCochées = CASES_DES_PERTURBATIONS.filter((caseÀCocher) => perturbations.value[caseÀCocher.champ])
  if (casesCochées.length > 0) {
    const libellés = casesCochées.map((caseCochée) => caseCochée.libellé)
    lignes.push({ libellé: 'Perturbations', valeur: libellés.join(', ') })
  }
  if (perturbations.value.note !== '') {
    lignes.push({ libellé: 'Note', valeur: perturbations.value.note })
  }
  return lignes
})

function jourDécalé(décalageEnJours: number): string {
  const date = dateDuJour(jour.value)
  return jourLocal(new Date(date.getFullYear(), date.getMonth(), date.getDate() + décalageEnJours))
}

function entêtes(): HeadersInit {
  return { Authorization: `Bearer ${props.jeton}` }
}

async function chargerLaNuit() {
  jour.value = await journéeEnCours(new Date(), props.jeton)
  const réponse = await fetch(`/api/nuits/${jour.value}`, { headers: entêtes() })
  if (!réponse.ok) {
    await proposerLesHeures()
    return
  }
  const nuit: NuitJson = await réponse.json()
  choix.value = { endormissement: nuit.endormissement, continuite: nuit.continuite }
  coucher.value = heureLocale(nuit.coucher_ms)
  lever.value = heureLocale(nuit.lever_ms)
  if (nuit.perturbations !== undefined) {
    perturbations.value = nuit.perturbations
  }
  enModification.value = false
}

/** Pour une nuit pas encore notée : le coucher souhaité, et le lever du même jour la semaine dernière. */
async function proposerLesHeures() {
  const réglages = await fetch('/api/reglages', { headers: entêtes() })
  if (réglages.ok) {
    const { coucher_souhaite }: { coucher_souhaite: string } = await réglages.json()
    coucher.value = coucher_souhaite
  }
  const réponse = await fetch(`/api/nuits/${leMêmeJourLaSemaineDernière.value}`, { headers: entêtes() })
  if (réponse.ok) {
    const nuitDeLaSemaineDernière: NuitJson = await réponse.json()
    lever.value = heureLocale(nuitDeLaSemaineDernière.lever_ms)
  }
}

async function enregistrerLAgenda() {
  erreurs.value = erreursDeLAgendaDuMatin({ ...choix.value, coucher: coucher.value, lever: lever.value })
  message.value = null
  if (erreurs.value.length > 0) {
    return
  }
  const heures = heuresDeLaNuit(coucher.value, lever.value, dateDuJour(jour.value))
  const réponse = await fetch(`/api/nuits/${jour.value}`, {
    method: 'POST',
    headers: entêtes(),
    body: JSON.stringify({
      endormissement: choix.value.endormissement,
      continuite: choix.value.continuite,
      coucher_ms: heures.coucherMs,
      lever_ms: heures.leverMs,
      perturbations: perturbations.value,
    }),
  })
  message.value = réponse.ok ? 'Agenda enregistré.' : `L'agenda n'a pas pu être enregistré : le serveur a répondu ${réponse.status}.`
  enModification.value = !réponse.ok
}

onMounted(chargerLaNuit)
</script>

<template>
  <section class="flex flex-col gap-5 rounded-2xl bg-dracula-current-line p-5">
    <h2 class="text-2xl font-semibold">Agenda du matin</h2>
    <p>Nuit du {{ jourAffiché(veille) }} au {{ jourAffiché(jour) }}</p>
    <SaisieEnregistree v-if="!enModification" :lignes="agendaEnregistré" @modifier="enModification = true" />
    <form v-else class="flex flex-col gap-6" @submit.prevent="enregistrerLAgenda">
      <ChoixDuNiveau
        v-for="échelle in ÉCHELLES"
        :key="échelle.champ"
        v-model="choix[échelle.champ]"
        :nom="échelle.champ"
        :titre="échelle.titre"
        :niveaux="échelle.niveaux"
      />
      <div class="grid grid-cols-2 gap-3">
        <RoueDeLHeure v-model="coucher" nom="Coucher" :pas-en-minutes="5" />
        <RoueDeLHeure v-model="lever" nom="Lever" :pas-en-minutes="5" />
      </div>
      <!-- Fermée par défaut : on ne l'ouvre que s'il s'est passé quelque chose. -->
      <details class="rounded-xl border-2 border-dracula-comment p-4">
        <summary class="cursor-pointer text-lg font-semibold">Perturbations</summary>
        <div class="mt-4 flex flex-col gap-3">
          <label v-for="caseÀCocher in CASES_DES_PERTURBATIONS" :key="caseÀCocher.champ" class="flex items-center gap-3">
            <input v-model="perturbations[caseÀCocher.champ]" type="checkbox" :name="caseÀCocher.champ" class="size-5 accent-dracula-purple" />
            {{ caseÀCocher.libellé }}
          </label>
          <label class="flex flex-col gap-1">
            Note
            <textarea v-model="perturbations.note" name="note" rows="2" class="rounded-lg border border-dracula-comment bg-dracula-background p-2" />
          </label>
        </div>
      </details>
      <button type="submit" class="rounded-lg bg-dracula-purple p-3 font-semibold text-dracula-background">Enregistrer</button>
      <ul v-if="erreurs.length > 0" class="list-disc pl-5 text-dracula-red">
        <li v-for="erreur in erreurs" :key="erreur">{{ erreur }}</li>
      </ul>
    </form>
    <p v-if="message !== null">{{ message }}</p>
  </section>
</template>

import { expect, test } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import RoueDeLHeure from './RoueDeLHeure.vue'

/** Les valeurs d'une colonne de la roue, dans l'ordre où elle les fait tourner. */
function suiteDeLaColonne(page: VueWrapper, colonne: string): string {
  const valeurs = page.findAll(`[aria-label="${colonne}"] button`).map((bouton) => bouton.attributes('value'))
  return valeurs.join(' ')
}

// Pour aller de minuit à 1 h, ou de 23 h 59 à minuit, sans faire tout le tour (ANO-0003).
test('la roue tourne en boucle : après 23 vient 00, et après 59 vient 00', () => {
  const page = mount(RoueDeLHeure, { props: { nom: 'Coucher', pasEnMinutes: 1, modelValue: '23:59' } })

  expect(suiteDeLaColonne(page, 'Coucher, heures')).toContain('23 00')
  expect(suiteDeLaColonne(page, 'Coucher, minutes')).toContain('59 00')
})

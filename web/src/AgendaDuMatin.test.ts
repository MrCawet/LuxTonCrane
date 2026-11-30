import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import AgendaDuMatin from './AgendaDuMatin.vue'
import { JETON, doublureDuServeur } from './doublureDuServeur'
import { choisirSurLaRoue, heureDeLaRoue, minutesDeLaRoue } from './roueDeLHeureDansLesTests'

const COUCHER_MS = new Date(2026, 10, 7, 23, 15).getTime()
const LEVER_MS = new Date(2026, 10, 8, 7, 0).getTime()

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(2026, 10, 8, 9, 0))
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

test("la page note l'agenda de la nuit qui finit ce matin", async () => {
  const serveur = doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  await page.find('input[value="calme"]').setValue(true)
  await page.find('input[value="reveil_bref"]').setValue(true)
  await choisirSurLaRoue(page, 'Coucher', '23:15')
  await choisirSurLaRoue(page, 'Lever', '07:00')
  expect(page.find('button[type="submit"]').text()).toBe('Enregistrer')
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(serveur.nuits.get('2026-11-08')).toEqual({
    jour: '2026-11-08',
    endormissement: 'calme',
    continuite: 'reveil_bref',
    coucher_ms: COUCHER_MS,
    lever_ms: LEVER_MS,
    perturbations: { couche_tard: false, reveille_par_les_enfants: false, pensees_stressantes: false, note: '' },
  })
  expect(page.text()).toContain('Agenda enregistré.')
})

test("les perturbations sont fermées par défaut, et s'enregistrent avec la nuit", async () => {
  const serveur = doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  const zone = page.find('details')
  expect(zone.find('summary').text()).toBe('Perturbations')
  expect((zone.element as HTMLDetailsElement).open).toBe(false)

  await page.find('input[value="calme"]').setValue(true)
  await page.find('input[value="reveil_bref"]').setValue(true)
  await page.find('input[name="couche_tard"]').setValue(true)
  await page.find('input[name="pensees_stressantes"]').setValue(true)
  await page.find('textarea[name="note"]').setValue('Concert')
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(serveur.nuits.get('2026-11-08')).toMatchObject({
    perturbations: { couche_tard: true, reveille_par_les_enfants: false, pensees_stressantes: true, note: 'Concert' },
  })
  expect(page.text()).toContain('Perturbations : Couché tard (travail, événement), Pensées stressantes')
  expect(page.text()).toContain('Note : Concert')
})

test("une nuit sans perturbation n'en affiche aucune", async () => {
  doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  await page.find('input[value="calme"]').setValue(true)
  await page.find('input[value="reveil_bref"]').setValue(true)
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(page.text()).not.toContain('Perturbations')
  expect(page.text()).not.toContain('Note')
})

test("l'agenda enregistré s'affiche en valeurs, et « Modifier » rend les champs", async () => {
  doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  await page.find('input[value="calme"]').setValue(true)
  await page.find('input[value="reveil_bref"]').setValue(true)
  await choisirSurLaRoue(page, 'Coucher', '23:15')
  await choisirSurLaRoue(page, 'Lever', '07:00')
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(page.find('form').exists()).toBe(false)
  expect(page.text()).toContain('Endormissement : Calme')
  expect(page.text()).toContain('Continuité de la nuit : Réveil bref')
  expect(page.text()).toContain('Coucher : 23:15')
  expect(page.text()).toContain('Lever : 07:00')

  await page.find('button[name="modifier"]').trigger('click')

  expect(heureDeLaRoue(page, 'Coucher')).toBe('23:15')
})

test('une nuit déjà notée se retrouve préremplie', async () => {
  const serveur = doublureDuServeur()
  serveur.nuits.set('2026-11-08', {
    jour: '2026-11-08',
    endormissement: 'agite',
    continuite: 'sans_reveil',
    coucher_ms: COUCHER_MS,
    lever_ms: LEVER_MS,
    perturbations: { couche_tard: false, reveille_par_les_enfants: true, pensees_stressantes: false, note: '' },
  })

  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Endormissement : Agité')
  expect(page.text()).toContain('Perturbations : Réveillé par les enfants')
  await page.find('button[name="modifier"]').trigger('click')

  expect((page.find('input[value="agite"]').element as HTMLInputElement).checked).toBe(true)
  expect((page.find('input[value="sans_reveil"]').element as HTMLInputElement).checked).toBe(true)
  expect(heureDeLaRoue(page, 'Coucher')).toBe('23:15')
  expect(heureDeLaRoue(page, 'Lever')).toBe('07:00')
})

test("une nuit pas encore notée propose l'heure du coucher souhaitée comme coucher", async () => {
  const serveur = doublureDuServeur()
  serveur.réglages.coucher_souhaite = '22:30'

  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  expect(heureDeLaRoue(page, 'Coucher')).toBe('22:30')
})

test('une nuit pas encore notée propose le lever de la nuit notée 7 jours plus tôt', async () => {
  const serveur = doublureDuServeur()
  serveur.nuits.set('2026-11-01', {
    jour: '2026-11-01',
    endormissement: 'calme',
    continuite: 'sans_reveil',
    coucher_ms: new Date(2026, 9, 31, 23, 0).getTime(),
    lever_ms: new Date(2026, 10, 1, 7, 45).getTime(),
  })

  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  expect(heureDeLaRoue(page, 'Lever')).toBe('07:45')
})

// La page peut être livrée avant le serveur, qui rend alors les nuits sans leurs perturbations.
test("une nuit rendue sans perturbations n'en affiche aucune", async () => {
  const serveur = doublureDuServeur()
  serveur.nuits.set('2026-11-08', {
    jour: '2026-11-08',
    endormissement: 'calme',
    continuite: 'sans_reveil',
    coucher_ms: COUCHER_MS,
    lever_ms: LEVER_MS,
  })

  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Endormissement : Calme')
  expect(page.text()).not.toContain('Perturbations')
})

test('les niveaux se lisent par ce qui s\'est passé', async () => {
  doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain("je ne me souviens pas d'avoir attendu")
  expect(page.text()).toContain('je me suis levé, j\'ai pris le téléphone, ou je suis resté éveillé longtemps')
})

// Pour choisir l'heure plus vite (US-0021).
test("les heures du coucher et du lever se choisissent par pas de 5 minutes", async () => {
  doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  for (const nom of ['Coucher', 'Lever']) {
    expect(minutesDeLaRoue(page, nom)).toEqual(['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'])
  }
})

test("la page dit pourquoi elle refuse l'agenda, et n'envoie rien", async () => {
  const serveur = doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  await page.find('input[value="calme"]').setValue(true)
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(serveur.nuits.size).toBe(0)
  expect(page.text()).toContain('Choisis un niveau pour la continuité de la nuit.')
})

test("l'agenda dit la nuit sur laquelle il porte", async () => {
  doublureDuServeur()
  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Nuit du samedi 7/11 au dimanche 8/11')
})

test("après minuit, avant le coucher noté, l'agenda reste celui de la nuit de la veille", async () => {
  vi.setSystemTime(new Date(2026, 10, 9, 0, 30))
  const serveur = doublureDuServeur()
  serveur.nuits.set('2026-11-08', {
    jour: '2026-11-08',
    endormissement: 'calme',
    continuite: 'sans_reveil',
    coucher_ms: COUCHER_MS,
    lever_ms: LEVER_MS,
  })

  const page = mount(AgendaDuMatin, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Nuit du samedi 7/11 au dimanche 8/11')
  expect(page.text()).toContain('Coucher : 23:15')
})

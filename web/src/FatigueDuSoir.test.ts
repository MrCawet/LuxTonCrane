import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import FatigueDuSoir from './FatigueDuSoir.vue'
import { JETON, doublureDuServeur } from './doublureDuServeur'
import { choisirSurLaRoue, heureDeLaRoue, minutesDeLaRoue } from './roueDeLHeureDansLesTests'

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(2026, 10, 8, 21, 0))
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

test("la page note la fatigue d'aujourd'hui", async () => {
  const serveur = doublureDuServeur()
  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  await page.find('input[value="genante"]').setValue(true)
  expect(page.find('button[type="submit"]').text()).toBe('Enregistrer')
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(serveur.journées.get('2026-11-08')).toMatchObject({ jour: '2026-11-08', fatigue: 'genante' })
  expect(page.text()).toContain('Fatigue enregistrée.')
})

test('la prise de mélatonine se choisit par pas de 5 minutes, et s\'enregistre avec la fatigue', async () => {
  const serveur = doublureDuServeur()
  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  expect(minutesDeLaRoue(page, 'Mélatonine')).toEqual(['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'])
  await page.find('input[value="legere"]').setValue(true)
  await choisirSurLaRoue(page, 'Mélatonine', '21:35')
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(serveur.journées.get('2026-11-08')).toEqual({
    jour: '2026-11-08',
    fatigue: 'legere',
    prise_de_melatonine: '21:35',
  })
  expect(page.text()).toContain('Prise de mélatonine : 21:35')
})

test('une prise de mélatonine déjà notée se retrouve préremplie', async () => {
  const serveur = doublureDuServeur()
  serveur.journées.set('2026-11-08', { jour: '2026-11-08', fatigue: 'aucune', prise_de_melatonine: '22:05' })

  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Prise de mélatonine : 22:05')
  await page.find('button[name="modifier"]').trigger('click')

  expect(heureDeLaRoue(page, 'Mélatonine')).toBe('22:05')
})

test("la fatigue enregistrée s'affiche en valeur, et « Modifier » rend les champs", async () => {
  doublureDuServeur()
  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  await page.find('input[value="genante"]').setValue(true)
  await page.find('form').trigger('submit')
  await flushPromises()

  expect(page.find('form').exists()).toBe(false)
  expect(page.text()).toContain('Fatigue de la journée : Gênante')

  await page.find('button[name="modifier"]').trigger('click')

  expect((page.find('input[value="genante"]').element as HTMLInputElement).checked).toBe(true)
})

test('une fatigue déjà notée se retrouve préremplie', async () => {
  const serveur = doublureDuServeur()
  serveur.journées.set('2026-11-08', { jour: '2026-11-08', fatigue: 'somnolence' })

  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Fatigue de la journée : Somnolence')
  await page.find('button[name="modifier"]').trigger('click')

  expect((page.find('input[value="somnolence"]').element as HTMLInputElement).checked).toBe(true)
})

// La page peut être livrée avant le serveur, qui rend alors la journée sans la prise de mélatonine.
test("une journée rendue sans prise de mélatonine n'en affiche aucune", async () => {
  const serveur = doublureDuServeur()
  serveur.journées.set('2026-11-08', { jour: '2026-11-08', fatigue: 'aucune' })

  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Fatigue de la journée : Aucune')
  expect(page.text()).not.toContain('Prise de mélatonine')
})

test("les niveaux se lisent par ce qui s'est passé dans la journée", async () => {
  doublureDuServeur()
  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain("je n'ai pas pensé à ma fatigue")
  expect(page.text()).toContain("j'ai lutté pour ne pas m'endormir, ou je me suis endormi sans le vouloir")
})

test('la fatigue dit la journée sur laquelle elle porte', async () => {
  doublureDuServeur()
  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Journée du dimanche 8/11')
})

test("après minuit, avant le coucher noté, la fatigue reste celle de la veille", async () => {
  vi.setSystemTime(new Date(2026, 10, 9, 0, 30))
  const serveur = doublureDuServeur()
  serveur.journées.set('2026-11-08', { jour: '2026-11-08', fatigue: 'genante' })

  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  expect(page.text()).toContain('Journée du dimanche 8/11')
  expect(page.text()).toContain('Fatigue de la journée : Gênante')
})

test("« Maintenant » place la prise de mélatonine sur l'heure du moment, arrondie aux 5 minutes les plus proches", async () => {
  doublureDuServeur()
  const page = mount(FatigueDuSoir, { props: { jeton: JETON } })
  await flushPromises()

  vi.setSystemTime(new Date(2026, 10, 8, 21, 37))
  await page.find('button[name="maintenant"]').trigger('click')
  expect(heureDeLaRoue(page, 'Mélatonine')).toBe('21:35')

  vi.setSystemTime(new Date(2026, 10, 8, 21, 38))
  await page.find('button[name="maintenant"]').trigger('click')
  expect(heureDeLaRoue(page, 'Mélatonine')).toBe('21:40')
})

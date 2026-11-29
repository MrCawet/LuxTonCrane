import { afterEach, expect, test, vi } from 'vitest'
import { JETON, doublureDuServeur } from './doublureDuServeur'
import { journéeEnCours } from './journeeEnCours'

const NUIT = { endormissement: 'calme', continuite: 'sans_reveil', coucher_ms: 0, lever_ms: 0 }

afterEach(() => {
  vi.unstubAllGlobals()
})

test("après minuit, tant que la nuit n'est pas notée, la journée en cours est la veille", async () => {
  doublureDuServeur()

  expect(await journéeEnCours(new Date(2026, 10, 9, 0, 30), JETON)).toBe('2026-11-08')
})

test('après minuit, une fois la nuit notée, la journée en cours est le jour même', async () => {
  const serveur = doublureDuServeur()
  serveur.nuits.set('2026-11-09', { jour: '2026-11-09', ...NUIT })

  expect(await journéeEnCours(new Date(2026, 10, 9, 0, 30), JETON)).toBe('2026-11-09')
})

test('à partir de 6 h, la journée en cours est le jour même, même sans nuit notée', async () => {
  doublureDuServeur()

  expect(await journéeEnCours(new Date(2026, 10, 9, 6, 0), JETON)).toBe('2026-11-09')
})

import { jourLocal } from './heuresDuReleve'

/** Avant cette heure, une nuit pas encore notée n'est pas finie : on ne s'est peut-être pas encore couché. */
const HEURE_DU_CHANGEMENT_DE_JOURNÉE = 6

/**
 * La journée en cours (`AAAA-MM-JJ`) : elle ne change pas à minuit. Avant 6 h, tant que la nuit qui finit ce jour-là
 * n'est pas notée, c'est encore la veille.
 */
export async function journéeEnCours(maintenant: Date, jeton: string): Promise<string> {
  const aujourdhui = jourLocal(maintenant)
  if (maintenant.getHours() >= HEURE_DU_CHANGEMENT_DE_JOURNÉE) {
    return aujourdhui
  }
  const réponse = await fetch(`/api/nuits/${aujourdhui}`, { headers: { Authorization: `Bearer ${jeton}` } })
  if (réponse.ok) {
    return aujourdhui
  }
  const hier = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate() - 1)
  return jourLocal(hier)
}

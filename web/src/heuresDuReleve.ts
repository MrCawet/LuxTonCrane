/** Les instants d'une nuit, en millisecondes depuis le 1er janvier 1970 (UTC). */
export interface HeuresDeLaNuit {
  coucherMs: number
  leverMs: number
}

/**
 * Place dans le temps les heures de l'agenda (`HH:MM`), autour du lever du `jour`, dans le fuseau du navigateur :
 * le coucher est la veille s'il tombe après le lever.
 */
export function heuresDeLaNuit(coucher: string, lever: string, jour: Date): HeuresDeLaNuit {
  const décalageDuCoucher = coucher < lever ? 0 : -1
  return {
    coucherMs: instantMs(jour, décalageDuCoucher, coucher),
    leverMs: instantMs(jour, 0, lever),
  }
}

/** Le coucher souhaité (`HH:MM`) qui suit le lever : le soir même, ou le lendemain s'il tombe avant le lever. */
export function coucherSouhaitéMs(coucherSouhaité: string, leverMs: number): number {
  const lever = new Date(leverMs)
  const leSoirMême = instantMs(lever, 0, coucherSouhaité)
  if (leSoirMême > leverMs) {
    return leSoirMême
  }
  return instantMs(lever, 1, coucherSouhaité)
}

/** L'heure `HH:MM` d'un instant, dans le fuseau du navigateur. */
export function heureLocale(instantMs: number): string {
  const moment = new Date(instantMs)
  return `${deuxChiffres(moment.getHours())}:${deuxChiffres(moment.getMinutes())}`
}

const MINUTES_PAR_JOUR = 24 * 60

/** L'heure `HH:MM` d'un moment, arrondie au pas le plus proche ; minuit passé, elle repart de 00:00. */
export function heureArrondie(moment: Date, pasEnMinutes: number): string {
  const minutesDepuisMinuit = moment.getHours() * 60 + moment.getMinutes()
  const nombreDePas = Math.round(minutesDepuisMinuit / pasEnMinutes)
  const minutesArrondies = (nombreDePas * pasEnMinutes) % MINUTES_PAR_JOUR
  const heures = Math.floor(minutesArrondies / 60)
  const minutes = minutesArrondies % 60
  return `${deuxChiffres(heures)}:${deuxChiffres(minutes)}`
}

/** Le jour `AAAA-MM-JJ` d'une date, dans le fuseau du navigateur. */
export function jourLocal(date: Date): string {
  return `${date.getFullYear()}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`
}

/** La date d'un jour `AAAA-MM-JJ`, à minuit dans le fuseau du navigateur. */
export function dateDuJour(jour: string): Date {
  const [année, mois, numéro] = jour.split('-').map(Number)
  return new Date(année, mois - 1, numéro)
}

const formatDuNomDuJour = new Intl.DateTimeFormat('fr-FR', { weekday: 'long' })

/** Un jour `AAAA-MM-JJ` tel qu'il se lit : `dimanche 8/11`. */
export function jourAffiché(jour: string): string {
  const date = dateDuJour(jour)
  const nomDuJour = formatDuNomDuJour.format(date)
  return `${nomDuJour} ${date.getDate()}/${date.getMonth() + 1}`
}

function deuxChiffres(nombre: number): string {
  return String(nombre).padStart(2, '0')
}

function instantMs(jour: Date, décalageEnJours: number, heure: string): number {
  const [heures, minutes] = heure.split(':').map(Number)
  const moment = new Date(jour.getFullYear(), jour.getMonth(), jour.getDate() + décalageEnJours, heures, minutes)
  return moment.getTime()
}

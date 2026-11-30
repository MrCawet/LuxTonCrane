---
id: REQ-0006
type: requete
titre: Après minuit, les réponses de la journée semblent effacées
statut: qualifie
cree_le: 2026-11-29
maj_le: 2026-11-29
source: interne
emetteur: Opérateur
canal: usage
recue_le: 2026-11-29
composants: [web]
tickets_lies: [ANO-0004]
tickets_derives: [ANO-0004]
resolution: qualifiee
---

## Provenance

Retour d'usage de l'opérateur, en conversation avec l'agent, le 2026-11-29, recopié ci-dessous avec sa réponse à la
question de l'agent. Qualifiée le même jour par l'agent en une anomalie : la page change de journée à minuit.

## Verbatim

> Il me semble avoir enregistré des réponses, et en allant donner les dernières éléments de la journée, tout semble
> réinitialiser. Il est minuit passé, peu être pour cela?
>
> Il faudrait indiquer clairement sur quand exactement porte la question

> Indiquez aussi le jour tour en haut.
> Sous la forme "dimanche d/m

## Analyse

La page prend la date du moment où elle s'ouvre : après minuit, l'agenda du matin, la fatigue du soir et le relevé du
jour passent au jour suivant et s'ouvrent vides. Les réponses ne sont pas perdues : elles sont gardées sous la veille.

1. La journée ne change pas à minuit, mais quand la nuit est notée, et au plus tard à 6 h (ANO-0004).
2. Chaque question dit le jour sur lequel elle porte, et le haut de la page le jour en cours, sous la forme
   « dimanche 29/11 » (ANO-0004).

## Questions ouvertes

- Que doit faire la page quand on la remplit après minuit, avant de se coucher ?
  - Réponse de l'opérateur (2026-11-29) : `Ne pas changer de journée temps que l'heure du coucher n'est pas indiqué. On change quand même passer 6h du matin.`

## Suite donnée

ANO-0004.

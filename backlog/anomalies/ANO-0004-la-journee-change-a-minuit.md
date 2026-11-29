---
id: ANO-0004
type: anomalie
titre: La journée change à minuit, et la page ne dit pas sur quel jour porte chaque question
statut: a_valider
priorite: essentiel
cree_le: 2026-11-29
maj_le: 2026-11-29
source: REQ-0006
emetteur: Opérateur
composants: [web]
tickets_lies: [REQ-0006]
objectif: aucun
niveau: 1
---

## Provenance

Tirée de [REQ-0006](../requetes/REQ-0006-reponses-effacees-apres-minuit.md), retour d'usage du 2026-11-29.
Qualifiée en anomalie par l'agent : la fatigue de la journée se note le soir, parfois après minuit, et la page la
rattache alors au lendemain. Priorité proposée par l'agent, `essentiel` : la saisie du soir semble perdue.
L'heure du coucher se note le matin, avec la nuit : l'agent lit « tant que l'heure du coucher n'est pas indiquée »
comme « tant que la nuit qui finit ce jour-là n'est pas notée ».

## Contexte

La page rattache l'agenda du matin, la fatigue du soir et le relevé du jour à la date de son ouverture.

## Comportement observé

Ouverte après minuit, la page montre une journée vide, alors que celle de la veille est notée. Rien ne dit sur quel
jour porte chaque question.

## Comportement attendu

- La journée en cours ne change pas à minuit : avant 6 h, tant que la nuit qui finit ce jour-là n'est pas notée, c'est
  encore la veille. À partir de 6 h, c'est le jour même.
- L'agenda du matin, la fatigue du soir et le relevé du jour portent sur la journée en cours.
- Le haut de la page affiche la journée en cours, sous la forme « dimanche 29/11 ».
- L'agenda du matin dit la nuit qu'il note (« Nuit du samedi 28/11 au dimanche 29/11 »), la fatigue du soir la
  journée (« Journée du dimanche 29/11 »).

## Reproduction

1. Le soir, noter la fatigue de la journée.
2. Après minuit, rouvrir la page : la fatigue est vide.

## Critères d'acceptation

- [x] Après minuit, avant 6 h, sans nuit notée ce jour-là, la page affiche et note la journée de la veille.
- [x] À partir de 6 h, ou une fois la nuit du jour notée, elle passe au jour même.
- [x] Le haut de la page affiche la journée en cours sous la forme « dimanche 29/11 ».
- [x] L'agenda du matin et la fatigue du soir disent le jour sur lequel ils portent.

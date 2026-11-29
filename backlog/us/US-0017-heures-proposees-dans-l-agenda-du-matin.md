---
id: US-0017
type: us
titre: L'agenda du matin propose le coucher souhaité et le lever de la semaine dernière
statut: a_valider
priorite: confort
cree_le: 2026-11-28
maj_le: 2026-11-28
source: REQ-0005
emetteur: Opérateur
composants: [web]
tickets_lies: [REQ-0005, US-0016]
objectif: aucun
niveau: 1
epique: EP-0002
valeur: Pour l'opérateur, des roues déjà placées près de la bonne heure, le matin.
---

## Provenance

Tirée de [REQ-0005](../requetes/REQ-0005-retours-sur-l-agenda-et-les-graphiques.md), conversation du 2026-11-28.
Priorité proposée par l'agent, `confort` : la saisie marche déjà. Ce que la page propose sans les données (hypothèse
ci-dessous) est un choix de l'agent.

## Besoin

**En tant que** opérateur, **je veux** que l'agenda du matin me propose le coucher que je souhaitais et le lever du même
jour la semaine dernière, **afin de** n'avoir que peu à tourner les roues.

## Comportement attendu

- Une nuit pas encore notée : la roue du coucher montre l'heure du coucher souhaitée, celle du lever le lever de la nuit
  notée 7 jours plus tôt.
- Hypothèse : sans heure du coucher souhaitée, le coucher reste à 23:00 ; sans nuit notée 7 jours plus tôt, le lever
  reste à 07:00.
- Une nuit déjà notée montre ses heures, comme aujourd'hui.

## Critères d'acceptation

- [x] Une nuit pas encore notée propose l'heure du coucher souhaitée comme coucher.
- [x] Une nuit pas encore notée propose le lever de la nuit notée 7 jours plus tôt.

---
id: US-0019
type: us
titre: Le soir, l'agenda note l'heure de la prise de mélatonine
statut: a_valider
priorite: essentiel
cree_le: 2026-11-28
maj_le: 2026-11-28
source: REQ-0005
emetteur: Opérateur
composants: [web, agenda, serveur]
tickets_lies: [REQ-0005]
objectif: aucun
niveau: 1
valeur: Pour l'opérateur, savoir quand il a pris sa mélatonine, pour la mettre en regard de ses nuits.
---

## Provenance

Tirée de [REQ-0005](../requetes/REQ-0005-retours-sur-l-agenda-et-les-graphiques.md), conversation du 2026-11-28.
Priorité proposée par l'agent, `essentiel` : l'heure de la prise compte dans l'effet de la mélatonine sur
l'endormissement.

## Besoin

**En tant que** opérateur, **je veux** noter l'heure à laquelle je prends ma mélatonine chaque soir, **afin de** la
mettre en regard de mes nuits.

## Comportement attendu

- Le bloc du soir a une roue « Mélatonine », à la minute près, qui s'enregistre avec la fatigue de la journée.
- Une fois enregistrée, l'heure de la prise de mélatonine s'affiche en valeur, avec la fatigue.
- Hypothèse : la roue propose 21:00 tant que rien n'est noté ce soir-là.

## Critères d'acceptation

- [x] L'heure de la prise de mélatonine se choisit le soir sur une roue, et s'enregistre avec la journée.
- [x] Elle se retrouve à la lecture, et s'affiche en valeur une fois enregistrée.

## Questions ouvertes

- Où et quand se note l'heure de la prise ?
  - Réponse de l'opérateur (2026-11-28) : `Pas de préférence.` La question reste ouverte : c'est un choix du métier.
  - Le soir, au moment de la prise, ou le matin, de mémoire ?
    - Réponse de l'opérateur (2026-11-28) : `Le soir.`

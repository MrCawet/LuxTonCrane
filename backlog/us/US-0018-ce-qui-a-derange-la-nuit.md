---
id: US-0018
type: us
titre: L'agenda du matin note les perturbations de la nuit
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
valeur: Pour l'opérateur, distinguer une mauvaise nuit due à un événement d'une mauvaise nuit sans cause connue.
---

## Provenance

Tirée de [REQ-0005](../requetes/REQ-0005-retours-sur-l-agenda-et-les-graphiques.md), conversation du 2026-11-28. Les
trois éléments manquants (coucher tardif, réveil par les enfants, pensées stressantes) sont réunis par l'agent : ils
répondent tous à « pourquoi cette nuit ». Priorité proposée par l'agent, `essentiel` : sans eux, l'agenda prend un
dérangement extérieur pour un mauvais sommeil.

## Besoin

**En tant que** opérateur, **je veux** noter ce qui a dérangé ma nuit : un coucher tardif à cause du travail ou d'un
événement, un réveil à cause de mes enfants, des pensées stressantes qui m'empêchent de dormir, **afin de** lire mes
nuits avec leur cause.

## Comportement attendu

- L'agenda du matin a une zone « Perturbations », fermée par défaut, qui s'ouvre au toucher.
- Elle porte trois cases : « Couché tard (travail, événement) », « Réveillé par les enfants », « Pensées stressantes »,
  et une note libre.
- Les perturbations s'enregistrent avec la nuit, et une nuit enregistrée les affiche en valeurs ; une nuit sans
  perturbation n'en affiche aucune.

## Critères d'acceptation

- [x] La zone « Perturbations » est fermée par défaut et s'ouvre au toucher.
- [x] Les trois cases et la note libre s'enregistrent avec la nuit, et se retrouvent à la lecture.
- [x] Une nuit enregistrée affiche ses perturbations en valeurs.

## Questions ouvertes

- Comment se notent ces éléments ?
  - Réponse de l'opérateur (2026-11-28) : `Les 3 cases avec notes libre. Zone fermé par défaut, je l'ouvre que si il s'est passé un truc.`
- Quel nom porte la zone ?
  - Réponse de l'opérateur (2026-11-28) : `perturbations`

---
id: US-0021
type: us
titre: Les roues du coucher, du lever et de la mélatonine tournent par pas de 5 minutes
statut: a_valider
priorite: confort
cree_le: 2026-11-30
maj_le: 2026-11-30
source: REQ-0007
emetteur: Opérateur
composants: [web]
tickets_lies: [REQ-0007, ANO-0002]
objectif: aucun
niveau: 0
epique: EP-0002
valeur: Pour l'opérateur, une heure choisie plus vite, en tournant moins la roue.
---

## Provenance

Tirée de [REQ-0007](../requetes/REQ-0007-roues-plus-rapides-et-bouton-maintenant.md), conversation du 2026-11-30.
Elle remplace la saisie à la minute près d'ANO-0002. Priorité proposée par l'agent, `confort` : la saisie marche déjà.
La roue du coucher souhaité, déjà par pas de 15 minutes, n'est pas touchée : l'agent lit la demande comme visant les
roues à la minute.

## Critères d'acceptation

- [x] Les roues du coucher et du lever de l'agenda du matin proposent les minutes par pas de 5 (00, 05… 55).
- [x] La roue de la prise de mélatonine aussi.

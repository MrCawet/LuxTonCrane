---
id: ANO-0003
type: anomalie
titre: Les roues de l'heure s'arrêtent à 23 et à 59
statut: a_valider
priorite: confort
cree_le: 2026-11-28
maj_le: 2026-11-28
source: REQ-0005
emetteur: Opérateur
composants: [web]
tickets_lies: [REQ-0005, US-0016]
objectif: aucun
niveau: 0
epique: EP-0002
---

## Provenance

Tirée de [REQ-0005](../requetes/REQ-0005-retours-sur-l-agenda-et-les-graphiques.md), conversation du 2026-11-28.
Qualifiée en anomalie par l'agent : une roue tourne en boucle, celles livrées par US-0016 s'arrêtent au bout. Priorité
proposée par l'agent, `confort` : on choisit l'heure en remontant la roue.

## Critères d'acceptation

- [x] Après 23, la roue des heures montre 00 ; avant 00, elle montre 23.
- [x] Après la dernière minute, la roue des minutes montre 00 ; avant 00, elle montre la dernière.

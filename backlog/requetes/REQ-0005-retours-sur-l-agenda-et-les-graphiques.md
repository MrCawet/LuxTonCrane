---
id: REQ-0005
type: requete
titre: Des roues qui tournent en boucle, des heures proposées, plus de choses à noter, des graphiques à explorer
statut: qualifie
cree_le: 2026-11-28
maj_le: 2026-11-28
source: interne
emetteur: Opérateur
canal: conversation
recue_le: 2026-11-28
composants: [web, agenda, serveur]
tickets_lies: [ANO-0003, US-0017, US-0018, US-0019, US-0020]
tickets_derives: [ANO-0003, US-0017, US-0018, US-0019, US-0020]
resolution: qualifiee
---

## Provenance

Message de l'opérateur en conversation avec l'agent, le 2026-11-28, recopié ci-dessous. Qualifiée le même jour par
l'agent en cinq tickets, un par sujet. Le dernier point (la règle du cherry-pick) touche la façon de travailler, pas le
produit : il est fait directement dans CLAUDE.md, sans ticket.

## Verbatim

> Plusieurs modifications a faire.
> Les roue d'heure : elle ne sont pas cycliques, pas pratique quand on veut aller de minuit a 1h du matin par ex.
>
> Afficher par défaut l'heure souhaitée pour le coucher du soir, la même heure que le même jour de la  semaine dernière pour le lever.
>
> Pour les différentes questions posé, il manque des éléments : parfois, je me couche tard a code du travail ou d'un événement particulier, parfois je me réveil a cause de mes enfants.
>
> Parfois, des pensées stressante m'enpeche de dormir
>
> Je prends de la melatonine tout les soirs. Il faudrait noté l'heure où je la prends.
>
> Les graphiques : ils sont super, on a envie de pouvoir les ouvriers de les regarder plus en détail, parcourir les données sur une plus grande période.
>
> Retire la règle sur le cherry pick si elle est dans ce projet et ne l'applique pas.

## Analyse

1. Les roues de l'heure s'arrêtent à 23 et à 59 : elles doivent tourner en boucle (ANO-0003, US-0016 les a livrées).
2. L'agenda du matin propose le coucher souhaité comme coucher, et le lever du même jour de la semaine dernière comme
   lever (US-0017).
3. L'agenda note aussi ce qui a dérangé la nuit : un coucher tardif à cause du travail ou d'un événement, un réveil à
   cause des enfants, des pensées stressantes qui empêchent de dormir (US-0018).
4. L'agenda note l'heure de la prise de mélatonine, chaque soir (US-0019).
5. Les graphiques s'ouvrent en grand, et se parcourent sur une période plus longue (US-0020).

## Suite donnée

ANO-0003, US-0017, US-0018, US-0019, US-0020. La règle du tri des commits est retirée de CLAUDE.md.

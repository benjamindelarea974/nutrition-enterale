# Aide au choix du soluté de nutrition entérale

Version 1.1 · Mise à jour de l’outil le 16 décembre 2026.

Page HTML autonome en français, construite d’après la fiche de recommandations de l’équipe UTNC du CHU de La Réunion – site Sud, « Équivalences des produits de nutrition entérale CHU Sud ». Elle propose un parcours question par question et un récapitulatif imprimable.

## Utilisation

Ouvrir `index.html` dans un navigateur récent avec JavaScript activé. Renseigner l’âge et, si disponible, le poids. Avancer dans les questions selon la fonction digestive et les catégories de la fiche. Utiliser « Précédent » pour modifier une réponse.

La référence unique sélectionnable est retenue pour le récapitulatif. Si plusieurs références sont sélectionnables, choisir celle à retenir. Les références signalées indisponibles sur la fiche ou dont l’âge est incertain restent visibles et ne sont pas sélectionnables.

Aucun nom de patient n’est demandé. La page ne stocke ni ne transmet les réponses. L’impression est effectuée par le navigateur.

## Publication sur GitHub Pages

1. Placer `index.html` à la racine de la branche choisie.
2. Dans **Settings → Pages**, choisir **Deploy from a branch**.
3. Sélectionner la branche et **/(root)**, puis enregistrer.
4. Consulter l’adresse publiée dans **Settings → Pages** après le déploiement.

## Interprétation et validation

- Les seuils sont appliqués aux années révolues. La fiche indique 8–20 kg pour 1–6 ans et plus de 21 kg pour les plus de 6 ans. Une discordance ou un poids manquant entraîne une demande de choix de gamme. La correspondance entre ces seuils et les gammes est une interprétation à valider par l’UTNC.
- Les branches particulières « troubles glycémiques » et « diarrhée » sont proposées à partir de la partie « tube sain » de la fiche. Une situation associée ou incertaine nécessite un avis clinique.
- Les catégories énergétiques et de fibres reprennent les libellés de la fiche. Vérifier la composition exacte et les indications de chaque produit. Peptamen HN est indiqué à 1,33 kcal/mL par son fabricant, alors que la fiche le classe dans la colonne 1,5 kcal/mL.
- Les mentions « indisponible » reflètent la photographie fournie. Les deux références Peptamen adultes comportent un point d’interrogation sur l’âge dans cette fiche.
- La fiche ne donne pas les critères cliniques permettant de choisir la densité et les fibres. Elle ne couvre pas toutes les situations, notamment le tube altéré avant un an.

Avant un usage clinique, faire valider par l’UTNC les branches, les noms et références, les limites d’âge et de poids, la disponibilité et les indications actuelles. Vérifier l’indication de nutrition entérale, les contre-indications, les allergies et la fiche fabricant. Ce support ne calcule ni les volumes ni les débits.

## Maintenance

Les références et règles se trouvent dans le bloc `nutrition-core` de `index.html`. Modifier les données et les tests ensemble.

Pour exécuter les tests avec Node.js

```sh
node --test test-algorithme.cjs
```

## Sources complémentaires

- [Peptamen, fiche fabricant](https://www.nestlehealthscience.fr/nos-marques/peptamen/peptamen)
- [Peptamen HN, fiche fabricant](https://www.nestlehealthscience.fr/nos-marques/peptamen/peptamen-hn)
- [Peptamen Junior, fiche fabricant](https://www.nestlehealthscience.fr/nos-marques/peptamen-junior/peptamen-junior)

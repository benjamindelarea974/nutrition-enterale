# Aide au choix du soluté de nutrition entérale

Réanimation et Soins Intensifs Polyvalents Pédiatriques · CHU Réunion Sud

Version 2.0 · Mise à jour le 16 décembre 2026.

Page HTML autonome fondée sur la fiche UTNC du CHU de La Réunion, site Sud, « Équivalences des produits de nutrition entérale CHU Sud ». Le parcours propose les références de la branche choisie et un récapitulatif imprimable.

## Utilisation

1. Ouvrir `index.html` dans un navigateur récent avec JavaScript activé.
2. Renseigner l’âge et, si disponible, le poids. Suivre les questions et retenir une référence.
3. Utiliser le lien « Calculer les apports » ou accéder directement au calculateur. Saisir le volume total prescrit en mL sur 24 h.
4. Vérifier les valeurs préremplies pour 100 mL avec la fiche du produit utilisé. Les corriger si nécessaire. Pour une référence sans composition préremplie, saisir les quatre valeurs de la fiche.

Les apports affichés sont les valeurs déclarées multipliées par le volume en mL et divisées par 100. Les autres sources d’énergie et l’eau de rinçage sont exclues. Le calcul de Schofield est indépendant. Il utilise l’âge, le sexe et le poids, avec une taille mesurée ou estimée par l’équation de Gauld si disponible. L’estimation ulnaire est limitée ici à 5 ans et 4 mois jusqu’à 17 ans et 11 mois.

La page ne demande aucune identité et ne transmet pas les données saisies. Les liens vers les fiches fabricant ouvrent des sites externes.

## Interprétation

- Les seuils du parcours sont appliqués aux années révolues. La fiche indique 8–20 kg pour 1–6 ans et plus de 21 kg pour les plus de 6 ans. En cas de discordance, la gamme est à préciser.
- Les branches « troubles glycémiques » et « diarrhée » sont proposées depuis la partie « tube sain » de la fiche. Certaines situations ne sont pas couvertes.
- Les deux références Peptamen adultes portent un point d’interrogation sur l’âge dans la fiche. Elles restent visibles avec réserve et ne sont pas retenues dans le parcours.
- Les catégories énergétiques reprennent la fiche. Par exemple, Peptamen HN est indiqué à 1,33 kcal/mL par son fabricant.
- Le métabolisme basal prédit ne constitue pas une prescription énergétique. En réanimation, tenir compte du contexte clinique et de la calorimétrie indirecte lorsqu’elle est disponible et adaptée.

Vérifier avec l’UTNC les branches, les indications, l’âge autorisé et la formulation avant l’usage clinique. Les valeurs fabricant sont des moyennes et peuvent évoluer.

## Publication sur GitHub Pages

Placer `index.html` à la racine de la branche publiée. Dans **Settings → Pages**, sélectionner **Deploy from a branch**, la branche et **/(root)**, puis enregistrer.

## Maintenance et tests

Le bloc `nutrition-core` contient le catalogue et le parcours. Le bloc `calculations-core` contient les équations et les compositions par 100 mL avec les liens fabricant. Les références sans composition documentée nécessitent une saisie manuelle.

```sh
node --test test-algorithme.cjs test-calculs.cjs
```

## Références

- Fiche UTNC CHU de La Réunion, site Sud, « Équivalences des produits de nutrition entérale CHU Sud ».
- [Gauld et coll., Height prediction from ulna length](https://doi.org/10.1017/S0012162204000787).
- [NASPGHAN, équations de Schofield, tableau 2](https://members.naspghan.org/App_Themes/Members/docs/Section8_Nutrition.pdf).
- [ESPGHAN et coll., recommandations sur l’énergie pédiatrique](https://www.clinicalnutritionjournal.com/article/S0261-5614%2818%2931163-4/fulltext).

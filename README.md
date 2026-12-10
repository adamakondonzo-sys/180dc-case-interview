# Case Interview — Quiz et avis (180DC)

Site de fin de formation de 180 DC ECC : un quiz de 5 questions corrigé en direct, les 5 points essentiels à retenir, puis un lien vers le formulaire d'avis (Monday).

Tout le site tient dans `index.html`. Il est publié avec GitHub Pages.

## Formulaire d'avis

Le bouton « Donner mon avis » ouvre le formulaire Monday « Ton avis sur la formation ». Son lien est dans `const FORM_URL` en haut du script de `index.html`.

## Charte graphique

Couleurs et police de la stratégie de communication 180 DC ECC : vert foncé `#183420`, vert accent `#8cc63f`, vert affiche `#78ab37`, blanc cassé `#f3f6fa`, police Nunito Sans. Le logo pour fond sombre (`assets/logo-white.webp`) et le globe (`assets/globe.webp`) sont tirés du logo officiel : remplace-les par les fichiers officiels si le pôle marketing les fournit.

## Activer le comptage (Google Sheet)

1. Crée une Google Sheet, puis ouvre **Extensions > Apps Script**.
2. Remplace le code par celui de `tracking/apps-script.gs`, puis enregistre.
3. **Déployer > Nouveau déploiement**, type **Application Web** :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
4. Autorise le script, puis copie l'URL de l'application Web (elle commence par `https://script.google.com/macros/s/`).
5. Colle-la dans `index.html`, dans `const SHEET_URL = "";`.

Chaque visite, début de quiz, quiz terminé (avec le score) et clic vers le formulaire ajoute une ligne dans l'onglet **Evenements**. Aucun nom ni email n'est enregistré : seulement un identifiant aléatoire par navigateur.

## L'entonnoir dans la Google Sheet

Dans un deuxième onglet, ces formules comptent les personnes (et non les lignes) à chaque étape :

| Étape | Formule |
| --- | --- |
| Visiteurs | `=COUNTUNIQUE(FILTER(Evenements!B:B; Evenements!C:C="visite"))` |
| Ont commencé le quiz | `=COUNTUNIQUE(FILTER(Evenements!B:B; Evenements!C:C="quiz_debut"))` |
| Ont fini le quiz | `=COUNTUNIQUE(FILTER(Evenements!B:B; Evenements!C:C="quiz_fin"))` |
| Sont allés au formulaire | `=COUNTUNIQUE(FILTER(Evenements!B:B; Evenements!C:C="clic_formulaire"))` |
| Score moyen au quiz | `=AVERAGE(FILTER(Evenements!D:D; Evenements!C:C="quiz_fin"))` |

Le nombre de formulaires réellement envoyés se lit sur le board Monday (une ligne par réponse).

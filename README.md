# Case Interview — Quiz et avis (180DC)

Site de fin de formation : un quiz de 5 questions corrigé en direct, les 5 points essentiels à retenir, puis un lien vers le formulaire d'avis (Monday).

Tout le site tient dans `index.html`. Il est publié avec GitHub Pages.

## Activer le bouton du formulaire

Dans `index.html`, colle le lien du formulaire Monday dans `const FORM_URL = "";`.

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

# Muscu PPL 🏋️

Petite application web **hors-ligne** pour noter tes séances de musculation
**Push / Pull / Legs** sur ton téléphone. Aucune inscription, aucun serveur :
toutes les données restent **sur ton téléphone** (stockage local du navigateur).

## Ce que fait l’appli

- **Séances** : choisis Push, Pull ou Legs (ou crée ta propre séance type) et lance-la.
- **Saisie des séries** : pour chaque exercice, note le **poids** et le **nombre de répétitions** de chaque série.
  - Les valeurs de la dernière fois s’affichent en grisé ; un appui sur ✓ les reprend directement.
  - `+ Série` / `Retirer la dernière` pour ajuster le nombre de séries.
  - Les virgules sont acceptées (`52,5`). Poids `0` = poids du corps (affiché « PDC »).
  - À la fin, un message te signale tes **nouveaux records** 🏆.
- **Modifier les exercices** d’une séance type (crayon sur l’accueil) : ajouter, retirer, renommer, réordonner.
  Tu peux aussi ajouter un exercice ponctuellement pendant une séance.
- **Exercices équivalents** : un même poste peut proposer plusieurs exercices interchangeables
  (ex. développé couché *barre* ou *haltères*, *tractions* ou *tirage vertical*).
  - Dans l’éditeur de séance type : bouton `+ Équivalent` sous chaque exercice.
  - Pendant la séance : des boutons sous le nom de l’exercice permettent de choisir celui que tu fais.
  - La séance suivante propose automatiquement le dernier équivalent utilisé.
  - Chaque équivalent garde son propre historique, ses records et sa « dernière fois ».
- **Chronos de séance** (barre en haut de la séance en cours) :
  - **Séance** : minutes écoulées depuis le début.
  - **Depuis la dernière série** : temps de repos. Il repart de 0 à chaque série validée avec ✓
    (ou quand tu touches le chrono lui-même).
  - `Exo terminé` en bas d’un exercice le marque comme fait et fait défiler jusqu’au suivant.
  - Les chronos continuent même si tu fermes l’appli ou verrouilles le téléphone.
- **Anglais** (bouton *Anglais* dans la barre des chronos, ou Bilan → Anglais) :
  entraînement à la traduction pendant les temps de repos, chronos toujours visibles en haut.
  - Sens **FR → EN** ou **EN → FR**, mode **choix multiple** ou **écrire la traduction**.
  - En cas d’erreur, la bonne traduction s’affiche. En mode écrit, les articles (« la », « to »…),
    les accents et une petite faute de frappe sont tolérés.
  - **4 parcours indépendants**, chacun avec ses propres niveaux : FR → EN et EN → FR,
    en choix multiple et en écrit.
  - **120 niveaux** d’une cinquantaine de mots (**6 259 au total**), du niveau débutant (« Les bases »)
    au niveau avancé (expressions idiomatiques, anglais familier, mots soutenus, faux amis).
    Un mot est **validé** s’il est trouvé du premier coup ; sinon il faut **3 bonnes réponses d’affilée**
    (une erreur fait perdre la validation). Le niveau suivant se débloque à 80 % de mots validés,
    et les mots des niveaux précédents continuent de revenir.
  - **Ne plus revoir ce mot** : écarte le mot du parcours en cours (il compte comme validé) ;
    on peut le remettre depuis « Mots écartés ».
  - **Répétition intelligente** : un mot raté récemment revient très souvent ; un mot réussi revient
    de moins en moins à chaque bonne réponse d’affilée.
  - **Statistiques** par séance (mots traduits, % de réussite) visibles dans la séance, l’historique
    et la page Anglais, avec la liste des mots à revoir.
  - La liste des mots est dans `words.js` (une ligne `anglais|français` par mot, facile à compléter).
- **Poids de corps** (Bilan → Poids de corps) : une pesée par jour, courbe d’évolution,
  variation sur 30 jours et historique.
- **Bilan par exercice** : record, 1RM estimé, nombre de séances, courbe de progression
  (charge max, 1RM estimé ou volume) et **historique complet** série par série.
- **Historique** de toutes les séances (modifiables : date, séries, suppression).
- **Réglages** : thème clair/sombre, **export / import** d’une sauvegarde JSON.

## L’installer sur ton téléphone

L’appli doit être servie en HTTPS une fois (ensuite elle marche sans réseau).
Le plus simple : **GitHub Pages** sur ce dépôt.

1. Sur GitHub : *Settings → Pages → Build and deployment → Source : Deploy from a branch*,
   choisis la branche qui contient ces fichiers et le dossier `/ (root)`, puis *Save*.
2. Ouvre l’adresse affichée (du type `https://<utilisateur>.github.io/skills-copilot-codespaces-vscode/`) sur ton téléphone.
3. Ajoute-la à l’écran d’accueil :
   - **iPhone (Safari)** : bouton Partager → *Sur l’écran d’accueil*.
   - **Android (Chrome)** : menu ⋮ → *Installer l’application* / *Ajouter à l’écran d’accueil*.

L’appli s’ouvre alors en plein écran comme une vraie appli et fonctionne hors-ligne.

> 💾 Les données sont liées au navigateur du téléphone. Pense à faire
> **Réglages → Exporter mes données** de temps en temps pour garder une sauvegarde.

## Tester sur ordinateur

```bash
python3 -m http.server 8000
# puis ouvre http://localhost:8000
```

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `styles.css` | Apparence (thème clair / sombre) |
| `app.js` | Toute la logique (séances, saisie, bilan, sauvegarde) |
| `vocab.js` | Entraînement d’anglais (tirage, niveaux, statistiques) |
| `words.js` | Les 120 niveaux de vocabulaire (6 259 mots) |
| `sw.js` | Service worker : cache pour le mode hors-ligne |
| `manifest.webmanifest`, `icons/` | Installation sur l’écran d’accueil |

Après une modification des fichiers, incrémente `CACHE` dans `sw.js` pour que les
téléphones récupèrent la nouvelle version.

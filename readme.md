# Affichage conditionnel

Petite application JavaScript qui affiche un **espace différent selon le profil choisi** (étudiant ou professeur) en cliquant sur un bouton.

## Aperçu

La page contient :

- un titre : « Choisissez votre profil » ;
- deux boutons : **Étudiant** et **Professeur** ;
- deux blocs de contenu : « Espace étudiant » et « Espace professeur » (tous les deux masqués au chargement de la page).

## Fonctionnalités

- Masquage des deux espaces au chargement de la page (`window.onload`).
- Bouton **Étudiant** : affiche l'espace étudiant et masque l'espace professeur.
- Bouton **Professeur** : affiche l'espace professeur et masque l'espace étudiant.

## Structure du projet

```
.
├── index.html   # Structure de la page (titre, boutons, espaces étudiant et professeur)
├── script.js    # Logique JavaScript (fonctions affEtudiant() et affProf())
└── README.md
```

## Technologies utilisées

- HTML5
- JavaScript (vanilla), manipulation du DOM et du style CSS

## Fonctionnement du code

| Élément | Rôle |
| --- | --- |
| `window.onload` | Masque `#infoEtudiant` et `#infoProfesseur` dès que la page est chargée (`display: none`). |
| `affEtudiant()` | Affiche `#infoEtudiant` (`display: block`) et masque `#infoProfesseur`. |
| `affProf()` | Affiche `#infoProfesseur` (`display: block`) et masque `#infoEtudiant`. |

Les boutons du fichier HTML appellent ces fonctions via l'attribut `onclick`.

## Auteur

**Zakaria Lemchaouri**

- GitHub : [Ziko-20](https://github.com/Ziko-20)
- Portfolio : [portfolio-zakaria-lemchaouri.vercel.app](https://portfolio-zakaria-lemchaouri.vercel.app)
- LinkedIn : [zakaria-lemchaouri](https://linkedin.com/in/zakaria-lemchaouri)
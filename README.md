# FloraDesk — Gestion d'Inventaire de Pépinière & Smart Farming

**FloraDesk** est une application web Front-End développée en **JavaScript Vanilla (100 % sans framework)**, **HTML5** et **Tailwind CSS**, conçue pour digitaliser la gestion quotidienne des stocks d'une pépinière spécialisée dans les plantes ornementales, aromatiques et fruitières.

Pensée pour remplacer le suivi papier, l'application permet à l'équipe de gérer l'inventaire en temps réel, d'éviter les ruptures de stock grâce aux alertes visuelles et d'anticiper l'arrosage selon les conditions météorologiques locales via l'API publique **Open-Meteo**.

---

## Fonctionnalités

### Tableau de bord & KPIs dynamiques
- **Total des références** : nombre d'espèces actuellement affichées dans le catalogue.
- **Quantité totale en stock** : somme globale des unités disponibles.
- **Valeur totale du stock** : estimation financière cumulée en dirhams (`DH`).

### Gestion de l'inventaire (CRUD) & Stock critique
- **Chargement initial** depuis le fichier local `data/plants.json` (120 plantes) avec sauvegarde automatique dans `localStorage`.
- **Ajout** d'une nouvelle plante via une fenêtre modale avec contrôle des champs obligatoires (`Nom`, `Quantité`, `Prix`).
- **Modification** d'une plante existante avec pré-remplissage automatique du formulaire.
- **Suppression** d'une plante après confirmation de l'utilisateur.
- **Alerte Stock critique** : affichage automatique du badge **« Stock critique »** et mise en évidence en rouge lorsque `quantity <= 5`.

### Recherche, Filtrage & Tri
- **Recherche dynamique** par nom commun ou nom scientifique.
- **Filtres par catégorie** : `Toutes`, `Intérieur` (`Plante d'intérieur`), `Aromatique`, `Fruitier` (`Arbre fruitier`), `Succulente` et `Stock critique`.
- **Tri multi-critères** : `Derniers ajouts`, `Nom (A-Z)`, `Nom (Z-A)`, `Prix croissant`, `Prix décroissant` et `Stock`.
- **État vide** : affichage d'un message adapté (*« Aucune plante trouvée. »*) lorsqu'aucun résultat ne correspond.

### Widget Météo (API Open-Meteo)
- Saisie libre du nom d'une ville marocaine avec encodage sécurisé (`encodeURIComponent`).
- **Enchaînement de deux requêtes `async / await`** :
  1. **Geocoding API** (`geocoding-api.open-meteo.com`) : conversion du nom de ville en coordonnées GPS (`latitude`, `longitude`).
  2. **Forecast API** (`api.open-meteo.com`) : récupération de la température (`°C`), du vent (`km/h`), des précipitations (`mm`) et de la probabilité de pluie (`%`).
- **Conseil d'arrosage intelligent** selon un ordre de priorité (gel, forte chaleur, vent fort, risque de pluie, conditions normales).
- **Gestion des états** : indicateur de chargement (*« Chargement... »*) et messages d'erreur explicites (*« Ville introuvable »*, *« Service indisponible »*, *« Erreur réseau »*).

---

## Technologies utilisées

- **HTML5** (structure sémantique)
- **Tailwind CSS** (CDN v4)
- **JavaScript Vanilla (ES6+ Modules)** (`fetch`, `async/await`, manipulation DOM, `localStorage`)
- **API Open-Meteo** (Geocoding & Forecast, gratuite et sans clé API)

---

## Structure du projet

```text
floradesk/
├── index.html
├── README.md
├── .gitignore
├── data/
│   └── plants.json
└── js/
    ├── main.js
    ├── api/
    │   ├── plantsService.js
    │   └── weatherService.js
    ├── dom/
    │   ├── modal.js
    │   ├── renderKpis.js
    │   ├── renderPlants.js
    │   └── renderWeather.js
    └── utils/
        ├── filters.js
        ├── storage.js
        └── validation.js
```

---

## Installation et lancement en local

> L'application utilise les **ES Modules** (`type="module"`) et `fetch()`. Elle doit donc être ouverte via un serveur local (et non en `file://`).

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com/mariemaitayoub/floradesk.git
   cd floradesk
   ```

2. **Lancer un serveur local :**
   - Avec **VS Code** : clic droit sur `index.html` → **Open with Live Server**.
   - Ou avec **Node / Python** :
     ```bash
     npx serve .
     # ou
     python -m http.server 5500
     ```

3. Ouvrir le navigateur sur `http://127.0.0.1:5500` (ou le port affiché).

---

## Workflow Git

Le projet est organisé autour de commits conventionnels et de branches par fonctionnalité :

- `main` : version stable
- `feat/ui-layout` : structure HTML et modale
- `feat/dashboard-kpis` : chargement JSON et calcul des KPIs
- `feat/inventory-crud` : affichage des cartes, ajout, modification et suppression
- `feat/search-filter-sort` : recherche, filtres par catégorie et tri
- `feat/weather-api` : intégration Open-Meteo (Geocoding + Forecast) et conseils d'arrosage
- `feat/polish-bonus` : persistance `localStorage`, finitions UI et documentation

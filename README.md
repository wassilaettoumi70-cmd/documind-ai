# DocuMind AI

Assistant IA pour documents PDF : l'utilisateur dépose un PDF, obtient un **résumé automatique** (court ou détaillé) et peut **poser des questions** sur son contenu. Les documents sont organisés par **projets**.

Projet réalisé dans le cadre de la formation TS Développement Digital, option Web Full Stack (ISTA Benslimane).

## Fonctionnalités

- Inscription et connexion (JWT, mots de passe chiffrés avec bcrypt)
- Upload de PDF (jusqu'à 100 Mo) et extraction du texte
- Résumé automatique par IA (court / détaillé)
- Chat : questions-réponses sur le contenu du document, avec historique
- Projets : création, modification, suppression, déplacement de documents
- Recherche par nom, documents récents, suppression de documents
- Interface responsive (ordinateur et mobile)


## Aperçu

![Accueil](docs/home.png)
![Résumé](docs/summary.png)
![Chat](docs/chat.png)


## Stack technique

| Partie | Technologies |
|---|---|
| Frontend | React (Vite), React Router, Tailwind CSS, Axios, Lucide |
| Backend | Node.js, Express, Mongoose, Multer, pdf-parse |
| Base de données | MongoDB |
| Authentification | JWT, bcryptjs |
| IA | API Gemini (Google) |

## Architecture

```
[ Frontend React ]  <-- HTTP / JSON -->  [ Backend Express ]  <-->  [ MongoDB ]
   localhost:5173                          localhost:5000     <-->  [ API Gemini ]
```

```
documind-ai/
├── frontend/         # Application React
│   └── src/
│       ├── components/   # layout, sidebar, dashboard, document, ui
│       ├── pages/        # Login, Register, Home, Récents, Projet, Document...
│       ├── services/     # appels API (axios)
│       ├── context/      # authentification, projets
│       └── hooks/
└── backend/          # API REST
    ├── config/       # connexion MongoDB
    ├── models/       # User, Project, Document, Message
    ├── controllers/  # logique métier
    ├── routes/       # endpoints
    ├── middleware/   # protection JWT
    └── services/     # appels à l'IA
```

## Installation

**Prérequis :** Node.js (LTS), MongoDB en local (ou MongoDB Atlas), une clé API Gemini gratuite ([Google AI Studio](https://aistudio.google.com/app/apikey)).

```bash
git clone https://github.com/wassilaettoumi70-cmd/documind-ai.git
cd documind-ai
```

**Installation des dépendances (depuis la racine)**

```bash
npm run install:all
```

**Configuration**

Créer un fichier `backend/.env` (voir `backend/.env.example`) :

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/documind
CLIENT_URL=http://localhost:5173
JWT_SECRET=une_longue_chaine_aleatoire
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=votre_cle
GEMINI_MODEL=gemini-3.8-flash
GEMINI_FALLBACK_MODEL=
```

Créer un fichier `frontend/.env` :

```
VITE_API_URL=http://localhost:5000/api
```

**Lancement**

```bash
npm run dev
```

Le backend (http://localhost:5000) et le frontend (http://localhost:5173) démarrent ensemble dans le même terminal.

**Lancement séparé (optionnel)**

```bash
npm run dev --prefix backend
npm run dev --prefix frontend

```.

## API (résumé)

| Méthode | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Inscription |
| POST | `/api/auth/login` | Connexion |
| GET | `/api/auth/me` | Utilisateur connecté |
| GET / POST | `/api/projects` | Lister / créer des projets |
| PATCH / DELETE | `/api/projects/:id` | Modifier / supprimer un projet |
| GET / POST | `/api/documents` | Lister / uploader un PDF |
| GET / PATCH / DELETE | `/api/documents/:id` | Lire / modifier / supprimer |
| POST | `/api/documents/:id/summarize` | Générer le résumé |
| GET / POST | `/api/documents/:id/messages` | Historique / poser une question |
| GET | `/api/documents/stats` | Nombre de documents et stockage |

Toutes les routes (sauf inscription et connexion) nécessitent l'en-tête `Authorization: Bearer <token>`.

## Organisation du projet (gestion de projet)

- **Git / GitHub** : branches `main` (stable) et `develop` (travail), commits par fonctionnalité, fusion par Pull Request.
- **Méthode** : développement par étapes (sprints courts) : cadrage, maquette, frontend, backend, intégration.
- **Maquette** : inspirée d'un design de dashboard (sidebar, upload, résumé, chat).

## Limites connues

- L'offre gratuite de l'API Gemini limite le nombre de requêtes par jour : en cas de dépassement, l'application affiche un message et réessaie avec un autre modèle si configuré.
- Les PDF scannés (images sans texte) ne sont pas supportés.
- Le stockage affiché est calculé à partir de la taille des PDF ; la limite de 5 Go est indicative.

## Auteure

Wassila Et-Toumi
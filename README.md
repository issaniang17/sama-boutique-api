# Sunu Boutique API

API REST minimale pour le projet **Sunu Boutique**, developpee avec Node.js et Express.

## Fonctionnalites actuelles

- Serveur HTTP local sur le port `3000`
- Endpoint racine retourne une reponse JSON
- Gestion automatique du redemarrage lors des modifications avec `node --watch`
- Base Express prete pour l'ajout de nouvelles routes

## Stack technique

- **Node.js**
- **Express 5**
- JavaScript CommonJS
- npm

## Prerequis

- Node.js 18 ou une version ulterieure
- npm

Verifier les versions installees:

```bash
node --version
npm --version
```

## Installation

Cloner le depot puis se placer dans le dossier du projet:

```bash
git clone https://github.com/issaniang17/sama-boutique-api.git
cd sama-boutique-api
npm install
```

## Demarrage

Lancer l'API en mode developpement:

```bash
npm start
```

Le serveur ecoute sur:

```text
http://localhost:3000
```

## Endpoint disponible

### Accueil

```http
GET /
```

Reponse:

```json
{
  "name": "Issa"
}
```

Exemple avec curl:

```bash
curl http://localhost:3000/
```

## Structure du projet

```text
.
|-- app.js            # Configuration de l'application Express
|-- server.js         # Creation du serveur HTTP et lancement sur le port 3000
|-- server_ancien.js  # Ancienne implementation utilisant uniquement le module HTTP
|-- package.json      # Dependances et scripts npm
|-- package-lock.json # Versions verrouillees des dependances
`-- node_modules/     # Dependances installees
```

## Scripts npm

| Commande | Description |
|---|---|
| `npm start` | Demarre le serveur avec le mode watch de Node.js |
| `npm test` | Aucune suite de tests n'est actuellement configuree |

## Evolutions prevues

Ce depot constitue une base d'API pour Sunu Boutique. Les prochaines evolutions peuvent inclure:

- La gestion du catalogue de produits
- Les categories et la recherche
- Les routes de creation, modification et suppression
- La gestion des erreurs et des statuts HTTP
- Les tests automatises
- La configuration par variables d'environnement

## Auteur

Issa NIANG

## Licence

Ce projet utilise la licence ISC declaree dans `package.json`.

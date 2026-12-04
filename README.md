# Mini-Tombola

## 1. Présentation
Mini-Tombola est une application web permettant aux utilisateurs de participer
à des campagnes de tombola en renseignant simplement leur nom et leur numéro
de téléphone.
## 2. Prérequis

Pour lancer le projet, il faut avoir installé :

- Node.js
- npm

## 3. Installation et lancement

### Backend

Ouvrir un terminal et se placer dans le dossier Backend :

cd backend

Installer les dépendances :

npm install

Démarrer le serveur :

npm run start:dev

### Tests d'intégration

Pour tester les différents modules du backend, les commandes suivantes sont disponibles :

- `npm run test:campagne` : tests du module campagne.
- `npm run test:lot` : tests du module lot.
- `npm run test:particiation` : tests du module participation.

### Frontend

Ouvrir un nouveau terminal et se placer dans le dossier frontend :

cd frontend

Installer les dépendances :

npm install

Lancer le serveur de développement :

npm run dev

## 4. Choix techniques

### Backend : NestJS
J'ai choisi NestJS pour son organisation en modules. Cela permet de séparer les différentes fonctionnalités de l'application et de rendre le code plus facile à organiser et à maintenir.

Dans Mini-Tombola, cette organisation permet notamment de séparer la gestion des campagnes, des lots et des participations.

### ORM : TypeORM
Il permet de représenter les tables sous forme de classes TypeScript appelées entités, de gérer les relations entre les données et de simplifier les opérations d'ajout, de modification, de suppression et de lecture.

### Frontend : Next.js
J'ai choisi Next.js parce qu'il est basé sur React et propose une bonne organisation du code.

Son système de routage et ses layouts permettent de structurer les pages et de réutiliser facilement les composants.

Il offre également plusieurs modes de rendu des pages, comme le rendu côté client et le rendu côté serveur.

## 5. Fonctionnement de l'application

### Gestion des campagnes

Les campagnes représentent les différentes tombolas proposées aux utilisateurs. Chaque campagne possède ses propres informations, notamment son titre, sa période de validité et ses paramètres.

### Gestion des lots

Chaque campagne peut être associée à plusieurs lots qui représentent les récompenses que les participants peuvent gagner.

### Participation

Pour participer à une campagne, l'utilisateur renseigne simplement son nom et son numéro de téléphone.

### Gestion des probabilités

La probabilité de gain est définie par l'administrateur lors de la configuration de la campagne.

Ce choix permet de contrôler les chances de gain associées à chaque campagne sans effectuer automatiquement un calcul basé sur le stock disponible.
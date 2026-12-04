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

Ouvrir un terminal et se placer dans le dossier backend :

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

## 6. Améliorations possibles

Avec plus de temps, plusieurs améliorations pourraient être apportées à Mini-Tombola.

### Améliorations du frontend

- Améliorer la gestion des appels à l'API et des erreurs.
- Ajouter des indicateurs de chargement (loaders) pendant les opérations.
- Améliorer les validations des formulaires et les messages affichés aux utilisateurs.
- Développer une interface d'administration pour créer et gérer les campagnes et les lots.

### Améliorations du backend

- Ajouter un système d'authentification.
- Mettre en place une gestion des rôles et des permissions.
- Renforcer la sécurité des routes.
- Ajouter un historique des actions effectuées par les administrateurs.
- Préparer le déploiement de l'application en production.

### Nouvelles fonctionnalités

- Permettre aux utilisateurs de créer un compte et de consulter leurs participations.
- Intégrer des moyens de paiement Mobile Money.
- Ajouter un système de notifications pour informer les utilisateurs des nouvelles campagnes et des résultats.
- Mettre en place un système de suivi de la livraison des lots, depuis leur attribution jusqu'à leur réception par le gagnant.
- Ajouter un programme de fidélité permettant de récompenser les utilisateurs réguliers.
- Proposer des campagnes thématiques, par exemple pour soutenir des projets communautaires ou de développement rural.

L'objectif à long terme serait de faire évoluer Mini-Tombola vers une véritable plateforme de tombolas, permettant aux utilisateurs de découvrir différentes campagnes, de participer et de suivre leurs gains.

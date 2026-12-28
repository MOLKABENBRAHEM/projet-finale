# 🍕 PIZZA PETE'S
### Application de restauration — Projet final

**Équipe 6 – 3LIG3**

## 📌 Présentation du projet

Pizza Pete's est une application de restauration qui permet aux clients de consulter un menu, de personnaliser leurs pizzas, de gérer leur panier et de suivre leurs commandes.

Le projet est composé de trois parties complémentaires :
- **Backend :** gestion des données, des utilisateurs et des commandes.
- **Web :** interface web interactive développée avec React.
- **Mobile :** application mobile développée avec Flutter.

## 🎯 Objectifs du projet

- Digitaliser le processus de commande.
- Améliorer l'expérience utilisateur.
- Faciliter la gestion des commandes.
- Proposer une interface moderne et intuitive.
- Assurer une expérience accessible sur Web et Mobile.

## ✨ Fonctionnalités principales

### 👤 Espace client
- Inscription et connexion.
- Gestion du profil utilisateur.
- Consultation du menu.
- Personnalisation des pizzas.
- Gestion du panier.
- Passage et consultation des commandes.
- Historique des commandes.
- Suivi du statut des commandes.

### 🛠️ Espace administrateur
- Gestion des produits et du menu.
- Gestion des utilisateurs et des rôles.
- Consultation et gestion des commandes.
- Mise à jour des statuts des commandes.

### 📱 Application mobile
- Interface mobile avec Flutter.
- Accès aux fonctionnalités principales de l'application.
- Navigation adaptée aux smartphones.

## 🧰 Technologies utilisées

| Partie | Technologies |
|---|---|
| Backend | Java, Spring Boot, Maven |
| Web | React, Vite, JavaScript, CSS |
| Mobile | Flutter, Dart |
| Base de données | PostgreSQL |
| Gestion de versions | Git, GitHub |
| Gestion de projet | Jira |

## 📂 Organisation du projet

```text
projet-finale/
│
├── Pizza Pete Backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
├── pizza pete full app/
│   ├── PizzaPeteWeb/
│   │   ├── src/
│   │   ├── public/
│   │   ├── package.json
│   │   └── vite.config.js
│   │
│   └── PizzaPeteMobile/
│       ├── lib/
│       ├── assets/
│       ├── android/
│       └── pubspec.yaml
│
└── README.md
```

## ⚙️ Installation et lancement

### 1. Backend

Prérequis : Java, Maven (ou Maven Wrapper) et PostgreSQL.

Depuis le dossier `Pizza Pete Backend` :

```bash
./mvnw spring-boot:run
```

Sous Windows, il est également possible d'utiliser :

```bash
mvnw.cmd spring-boot:run
```

Configurer les paramètres de connexion PostgreSQL dans `application.properties` avant le lancement.

### 2. Application Web

Prérequis : Node.js et npm.

Depuis le dossier `PizzaPeteWeb` :

```bash
npm install
npm run dev
```

Ouvrir ensuite l'adresse locale indiquée dans le terminal.

### 3. Application Mobile

Prérequis : Flutter SDK et un émulateur ou un appareil compatible.

Depuis le dossier `PizzaPeteMobile` :

```bash
flutter pub get
flutter run
```

## 📋 Gestion du projet

Le projet est organisé en phases et en sprints. Les tâches, les responsables et l'avancement sont suivis à l'aide de Jira.

Les livrables et les documents de suivi sont conservés dans l'espace Google Drive de l'équipe.

## 👥 Équipe du projet

**Équipe 6 – 3LIG3**

Projet réalisé dans le cadre de la formation universitaire.

## 🔗 Dépôt GitHub

[Pizza Pete's – Projet final](https://github.com/MOLKABENBRAHEM/projet-finale)

---

*Pizza Pete's — Fresh taste, smart experience!* 🍕

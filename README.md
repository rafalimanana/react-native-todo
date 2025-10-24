# To-Do App (React Native / Expo)

## Description
To-Do App est une application mobile qui permet de gérer facilement vos tâches.  
Vous pouvez **ajouter, modifier, supprimer** des tâches et les **marquer comme terminées**.  
Toutes les tâches sont stockées localement grâce à **AsyncStorage**, ce qui permet de conserver les données même après la fermeture de l'application.

## Technologies
- React Native
- Expo
- React Hooks (useState, useEffect)
- AsyncStorage
- React Navigation (Stack)

## Fonctionnalités
- Ajouter une tâche avec un titre personnalisé
- Modifier une tâche existante
- Supprimer une tâche
- Marquer une tâche comme terminée ou annuler
- Stockage local des tâches avec persistance
- Interface stylée et responsive

## Installation

1. **Cloner le projet :**
```bash
git clone https://github.com/rafalimanana/react-native-todo.git
cd ToDoApp
```


2. **Installer les dépendances :**
```
npm install
```


3. **Lancer le projet :**
```
npx expo start
```

## Utilisation
- Écran principal : affiche la liste des tâches avec leur statut.
- Ajouter une tâche : bouton "+ Ajouter une tâche" ouvre le formulaire.
- Modifier une tâche : toucher le titre de la tâche pour accéder à l'écran d'édition.
- Terminer / Annuler : bouton vert/orange sur chaque tâche.
- Supprimer : bouton rouge sur chaque tâche.

## Structure du projet
```
react-native-todo/
│
├── src/
│   ├── components/
│   │   ├── TaskForm.js
│   │   └── TaskItem.js
│   │
│   └── screens/
│       ├── HomeScreen.js
│       ├── AddTaskScreen.js
│       └── EditTaskScreen.js
│
├── assets/
│
├── App.js
├── index.js
├── package.json
├── README.md
├── app.json
├── .gitignore
└── package-lock.json
```
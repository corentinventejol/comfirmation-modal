# Employee Confirmation Modal

Un composant React modal de confirmation pour la création d'employés, avec support du mode sombre, responsive et accessible.

## Installation

```bash
npm install employee-confirmation-modal
```

## Utilisation

```jsx
import React, { useState } from 'react';
import EmployeeConfirmationModal from 'employee-confirmation-modal';
import 'employee-confirmation-modal/lib/confirmationModal.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>
        Créer un employé
      </button>

      <EmployeeConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        employeeName="Jean Dupont"
        title="Employé créé avec succès !"
      />
    </div>
  );
}
```

## Props

| Prop | Type | Défaut | Description |
|------|------|--------|-------------|
| `isOpen` | `boolean` | `false` | État d'ouverture du modal |
| `onClose` | `function` | - | Fonction appelée à la fermeture |
| `employee` | `object` | `{}` | Données de l'employé `{firstName, lastName}` |
| `employeeName` | `string` | - | Nom complet de l'employé (alternative à employee) |
| `title` | `string` | `"Employé créé avec succès !"` | Titre du modal |
| `message` | `string` | - | Message personnalisé |
| `children` | `ReactNode` | - | Contenu personnalisé |
| `className` | `string` | `''` | Classes CSS additionnelles |

## Fonctionnalités

- ✅ **Responsive** : Adapté mobile et desktop
- ✅ **Mode sombre** : Support automatique avec `:root.dark`
- ✅ **Accessible** : ARIA labels, navigation clavier
- ✅ **Animations** : FadeIn et SlideIn fluides
- ✅ **Fermeture** : Échap, clic overlay, bouton fermer

## Mode sombre

Le modal supporte automatiquement le mode sombre. Ajoutez la classe `dark` à votre élément `:root` :

```javascript
// Activer le mode sombre
document.documentElement.classList.add('dark');
```

## Scripts de développement

```bash
# Build CommonJS
npm run build

# Build ES Modules  
npm run build:esm

# Build les deux versions
npm run build:all

# Nettoyer les builds
npm run clean
```

## Licence

MIT

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

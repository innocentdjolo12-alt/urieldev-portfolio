# Portfolio Personnel

Ceci est un modèle de portfolio moderne et réactif avec des effets visuels avancés.

## Fonctionnalités

- Thème clair/sombre
- Effets de particules interactifs
- Animations au défilement
- Formulaire de contact fonctionnel
- Design entièrement réactif
- Effets visuels avancés

## Configuration requise

1. **Node.js** (version 14 ou supérieure)
2. **npm** ou **yarn**

## Installation

1. **Cloner le dépôt**
   ```bash
   git clone [URL_DU_DEPOT]
   cd portfolio
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   ```

## Configuration

1. **EmailJS**
   - Créez un compte sur [EmailJS](https://www.emailjs.com/)
   - Créez un service email (Gmail, Outlook, etc.)
   - Créez un modèle d'email
   - Copiez les identifiants dans le fichier `.env` :
     ```
     VITE_EMAILJS_SERVICE_ID=votre_service_id
     VITE_EMAILJS_TEMPLATE_ID=votre_template_id
     VITE_EMAILJS_PUBLIC_KEY=votre_cle_publique
     ```

2. **Images**
   - Remplacez `photo_large.jpeg` et `photo.jpeg` par vos propres images
   - Assurez-vous que les chemins dans le code correspondent aux noms de vos fichiers

3. **Informations personnelles**
   - Modifiez le contenu dans `index.html` pour refléter vos informations personnelles
   - Mettez à jour les liens vers vos réseaux sociaux

## Personnalisation

### Couleurs
Les couleurs sont définies dans le fichier `styles.css` avec des variables CSS. Modifiez les valeurs dans `:root` et `[data-theme="dark"]` pour personnaliser les couleurs.

### Effets visuels
Les effets sont gérés dans `effects.js`. Vous pouvez ajuster les paramètres comme :
- Le nombre de particules
- Les couleurs des effets
- La vitesse des animations

### Thème
Pour ajouter ou modifier des couleurs de thème, éditez les variables CSS dans `styles.css`.

## Déploiement

### En local
```bash
npm run dev
# ou
yarn dev
```

### En production
1. Construisez le projet :
   ```bash
   npm run build
   # ou
   yarn build
   ```
2. Déployez le contenu du dossier `dist` sur votre hébergeur préféré (Netlify, Vercel, GitHub Pages, etc.)

## Structure des fichiers

- `index.html` - Structure de base du site
- `styles.css` - Styles CSS
- `script.js` - Logique JavaScript principale
- `effects.js` - Effets visuels et animations
- `.env` - Variables d'environnement (ne pas versionner)

## Personnalisation avancée

### Ajouter une nouvelle section
1. Ajoutez le HTML dans `index.html`
2. Ajoutez les styles correspondants dans `styles.css`
3. Si nécessaire, ajoutez du JavaScript dans `script.js`

### Modifier les effets de particules
Les paramètres des particules sont définis dans `effects.js` dans la fonction `initParticles()`. Consultez la [documentation de particles.js](https://vincentgarreau.com/particles.js/) pour plus d'options.

## Dépannage

### Les effets ne s'affichent pas
- Vérifiez que tous les fichiers JavaScript sont correctement chargés
- Vérifiez la console du navigateur pour les erreurs
- Assurez-vous que les chemins des fichiers sont corrects

### Le formulaire de contact ne fonctionne pas
- Vérifiez vos identifiants EmailJS dans `.env`
- Assurez-vous que le service et le modèle sont correctement configurés sur le site EmailJS
- Vérifiez la console du navigateur pour les erreurs

## Licence

Ce projet est sous licence MIT. N'hésitez pas à l'utiliser comme bon vous semble !

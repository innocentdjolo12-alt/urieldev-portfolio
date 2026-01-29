# Configuration EmailJS pour le formulaire de contact

## ⚠️ ACTION REQUISE - Erreur 400 détectée

L'erreur que vous voyez signifie que les IDs de service et template ne sont pas corrects. Suivez ces étapes :

## Étapes à suivre pour configurer l'envoi d'emails :

### 1. Créer un compte EmailJS
- Allez sur https://www.emailjs.com/
- Créez un compte gratuit avec votre email : innocentdjolo43@gmail.com

### 2. Créer un service email
- Dans le dashboard EmailJS, allez dans "Email Services"
- Cliquez sur "Add New Service"
- Choisissez votre fournisseur d'email (Gmail, Outlook, etc.)
- Connectez votre compte innocentdjolo43@gmail.com
- Donnez un nom à votre service (ex: "gmail_service")
- **Notez l'ID du service** (généré automatiquement)

### 3. Créer un template d'email
- Allez dans "Email Templates"
- Cliquez sur "Create New Template"
- Configurez le template comme suit :

**Template ID :** notez cet ID (ex: template_abc123)

**Contenu du template :**
```
Nouveau message de contact depuis votre portfolio

Nom : {{from_name}}
Email : {{from_email}}
Message : {{message}}

---
Envoyé depuis le formulaire de contact de votre portfolio
```

### 4. Mettre à jour le code JavaScript
Ouvrez le fichier `script.js` et remplacez les valeurs à la **ligne 152** :

```javascript
// Remplacez ces valeurs par vos vrais IDs
emailjs.send('VOTRE_SERVICE_ID', 'VOTRE_TEMPLATE_ID', {
```

**Exemple :**
```javascript
emailjs.send('service_gmail', 'template_contact', {
```

### 5. Obtenir votre clé publique (déjà configurée)
- Allez dans "Account" > "General"
- Votre clé publique est déjà configurée : `E61yudAy4DNLkgdDc`

### 6. Tester le formulaire
- Ouvrez votre portfolio dans le navigateur
- Remplissez le formulaire de contact
- Vérifiez que vous recevez bien l'email sur innocentdjolo43@gmail.com

## IDs courants EmailJS :
- Service ID : `service_xxx` (commence par "service_")
- Template ID : `template_xxx` (commence par "template_")
- Public Key : `B-xxx` (commence par "B-")

## Dépannage :
- **Erreur 400** : Vérifiez que le service ID et template ID sont corrects
- **Erreur 401** : Vérifiez que la clé publique est correcte
- **Erreur 403** : Vérifiez que le service email est activé

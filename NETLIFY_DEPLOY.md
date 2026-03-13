# 🌸 Déploiement Ostara AI sur Netlify

## 📋 Instructions étape par étape

### 1. Connecter à Netlify

Allez sur : https://app.netlify.com/

### 2. Créer un nouveau site

- Cliquez sur **"Add new site"** → **"Import an existing project"**
- Choisissez **"Deploy with GitHub"** (ou GitLab/Bitbucket)

### 3. Connecter votre repository

- Si ce projet n'est pas encore sur GitHub, créez un repository et poussez le code :
  ```bash
  git init
  git add .
  git commit -m "Initial commit - Ostara AI"
  git remote add origin https://github.com/VOTRE-USERNAME/ostara-ai.git
  git push -u origin main
  ```

### 4. Configuration Netlify

Dans les paramètres de build :
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Node version**: 18 ou supérieur

### 5. Variables d'environnement (optionnel)

Si vous avez des clés API spécifiques, ajoutez-les dans :
- Site settings → Environment variables

### 6. Déployer

Cliquez sur **"Deploy site"**

---

## 🚀 Déploiement via Netlify CLI (alternative)

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Lier le projet
netlify init

# Déployer
netlify deploy --prod
```

---

## 📱 Après le déploiement

1. Vous aurez une URL comme : `https://ostara-ai-xyz.netlify.app`
2. Ajoutez cette URL dans le code du widget Systeme.io :

```javascript
fetch('https://ostara-ai-xyz.netlify.app/api/ostara/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages: messages })
})
```

---

## ✅ Vérification

Après le déploiement, testez l'API :
- URL: `https://VOTRE-SITE.netlify.app/api/ostara/chat`
- Method: POST
- Body: `{"messages": [{"role": "user", "content": "Bonjour"}]}`

---

## 🆘 Support

Si vous avez des problèmes :
1. Vérifiez les logs dans Netlify → Deploys
2. Assurez-vous que Node.js 18+ est utilisé
3. Vérifiez les variables d'environnement

# Déploiement d'ElecPro (Pour la montre Galaxy Watch Ultra 2)

ElecPro est une **PWA statique** (HTML/CSS/JS). Aucune compilation n'est requise.
Pour générer l'**APK Wear OS**, PWABuilder a besoin d'une **URL HTTPS publique**.

## 1. Héberger (choisissez une méthode)

### A. Netlify (le plus rapide)
1. Créez un site sur https://app.netlify.com
2. Glissez-déposez le dossier `elecpro-app/` dans « Drag & drop »
3. C'est en ligne. Notez l'URL (ex. `https://mon-elecpro.netlify.app`)

### B. GitHub Pages
1. Créez un dépôt et poussez le contenu de `elecpro-app/`
2. Activez : Settings → Pages → Source « GitHub Actions »
3. Le workflow `.github/workflows/pages.yml` déploie automatiquement
4. URL : `https://<user>.github.io/<repo>/`

### C. Vercel / Cloudflare Pages / n'importe quel hébergeur statique
- Répertoire de sortie : la racine du dossier `elecpro-app/`
- Fichier d'entrée : `index.html`

> ⚠️ L'hébergement doit être en **HTTPS** (obligatoire pour PWA + service worker).

## 2. Générer l'APK (PWABuilder)

1. Rendez-vous sur https://www.pwabuilder.com
2. Collez l'**URL publique** de votre ElecPro (Étape 1)
3. Cliquez **Start** puis **Build** → choisissez **Android**
4. Téléchargez le package Android (APK ou AAB signable)

## 3. Installer sur la Galaxy Watch Ultra 2

La montre Wear OS refuse l'installation directe d'une APK « phone ». Procédez ainsi :

1. Installez **Wear Installer 2** (Play Store) sur le **téléphone** et la **montre**
2. Activez le **débogage ADB via Wi-Fi** sur la montre :
   - Paramètres → À propos → Numéro de build (taper 7×) → Options développeur → Débogage via réseau
3. Dans Wear Installer, connectez la montre, sélectionnez l'APK ElecPro, installez
4. L'icône ⚡ ElecPro apparaît dans le lanceur de la montre

> Astuce : depuis ⚙️ Réglages de l'app, activez le **Mode montre** pour un affichage
> condensé aux grandes cibles tactiles. Activez « Toujours allumé » sur la montre.

## 4. Installation simple sur le téléphone (sans APK)

Ouvrez l'URL ElecPro dans **Chrome / Samsung Internet** → Menu ⋮ →
« Installer l'application ». L'app s'ajoute à l'écran d'accueil et fonctionne hors-ligne.

## Fichiers du dossier
- `index.html` — application complète
- `sw.js` — service worker (hors-ligne)
- `manifest.json` — manifest PWA
- `icon-*.png` / `icon-maskable-*.png` / `icon.svg` — icônes
- `netlify.toml`, `_headers` — config d'hébergement
- `.github/workflows/pages.yml` — déploiement GitHub Pages
- `build-apk.md` — note complémentaire APK

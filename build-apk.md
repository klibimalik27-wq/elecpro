# ElecPro — Générer l'APK pour Galaxy Watch Ultra 2 (Wear OS)

ElecPro est une **PWA** déjà prête pour la conversion en APK (manifest + icônes
`any` et `maskable` de 192/384/512 px générées). Deux méthodes pour obtenir l'APK
installable sur la montre.

## Méthode 1 — PWABuilder (la plus simple, sans installation)

1. Déployez les fichiers du dossier `elecpro-app/` sur un hébergement public
   (GitHub Pages, Netlify, Vercel, ou votre propre serveur HTTPS).
   PWABuilder a **besoin d'une URL HTTPS publique** pour analyser la PWA.
2. Rendez-vous sur https://www.pwabuilder.com
3. Collez l'URL de votre ElecPro, cliquez **Start**, puis **Build** →
   choisissez **Android** (utilise Bubblewrap, génère un APK/AAB signable).
4. Téléchargez le package Android.

## Méthode 2 — Bubblewrap en local (contrôle total)

Prérequis : Node.js 18+, JDK 17, Android SDK + outils de build.

```bash
npm install -g @pwabuilder/pwabuilder
# ou via npx sans install :
npx @pwabuilder/pwabuilder --url https://VOTRE-URL-ElecPro --platform android
```

Le dossier généré contient le projet Android. Pour compiler l'APK :

```bash
cd pwabuilder-project/android
./gradlew assembleRelease
# signature (générer un keystore) :
keytool -genkey -v -keystore elecpro.keystore -alias elecpro -keyalg RSA -keysize 2048 -validity 10000
./gradlew bundleRelease   # ou assembleRelease
```

## Installer sur la Galaxy Watch Ultra 2

La montre Wear OS n'accepte pas l'installation directe d'une APK « phone »
depuis le navigateur. Procédez ainsi :

1. Installez **Wear Installer 2** (ou « Wear Installer ») depuis le Play Store
   sur le **téléphone** et la **montre**.
2. Activez le **Débogage ADB via Wi-Fi** sur la montre :
   Paramètres → À propos → Numéro de build (taper 7×) → Options développeur →
   Débogage via réseau.
3. Sur Wear Installer, connectez la montre, sélectionnez l'APK ElecPro et
   installez-la.
4. L'icône ⚡ ElecPro apparaît dans le lanceur de la montre.

> Astuce : l'interface est déjà optimisée (grands boutons, mode sombre,
> navigation en bas). Activez « Toujours allumé » sur la montre pour un
> accès terrain immédiat.

## Fichiers fournis dans ce dossier

- `index.html` — application complète (IA, calculs, normes, schémas, devis,
  carnet, GMAO, inventaire, sécurité)
- `sw.js` — service worker (fonctionnement hors-ligne)
- `manifest.json` — manifest PWA
- `icon-192/384/512.png` + `icon-maskable-*.png` — icônes
- `icon.svg` — source vectorielle

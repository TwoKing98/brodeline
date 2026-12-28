# Brodeline

Application Mac et web en français pour piloter la machine à broder **Brother Skitch PP1** en Bluetooth : choisir un fichier PES, le placer dans le cadre, l’envoyer à la machine et suivre la broderie.

![Écran d’accueil de Brodeline](./docs/accueil.png)

> Brodeline est une version modifiée de [Respira](https://github.com/jhbruhn/respira), créé par jhbruhn. Tout le travail sur le protocole de la machine vient de ce projet. Brodeline n’est lié ni à son auteur ni à Brother.

## Trois façons de l’utiliser

| | Pour qui | Où |
| --- | --- | --- |
| **Mac Intel** | Mac avec processeur Intel | [Téléchargements](../../releases/latest), fichier `Mac-Intel.dmg` |
| **Mac Apple** | Mac avec puce M1, M2, M3 ou plus récente | [Téléchargements](../../releases/latest), fichier `Mac-Apple.dmg` |
| **Web** | Chrome ou Edge, sans rien installer | lien du site à droite de cette page, dans « About » |

La version web ne marche ni dans Safari, ni dans Firefox, ni sur iPhone et iPad : ils ne permettent pas aux sites d’utiliser le Bluetooth. Tes fichiers de broderie restent sur ton appareil.

Ce qui a été essayé : la version Mac Intel s’ouvre et affiche les motifs ; le site s’ouvre et lit les fichiers PES. La version Mac Apple n’a pas encore été lancée sur un vrai Mac Apple.

## Installer sur un Mac

Il faut macOS 12 ou plus récent.

1. Ouvre le fichier `.dmg` et glisse Brodeline dans Applications.
2. Ouvre Brodeline. L’application n’est pas validée par Apple : si macOS la bloque, va dans Réglages Système > Confidentialité et sécurité, puis clique sur « Ouvrir quand même ».
3. Autorise le Bluetooth quand macOS le demande.

## Première connexion

Reste appuyé sur le bouton Bluetooth de la machine, puis ajoute-la dans les réglages Bluetooth du Mac. Ensuite, clique sur « Connecter la machine » dans Brodeline.

## Construire l’application

```bash
npm ci
npm run test:run
npm run electron:make -- --platform=darwin --arch=x64
```

Pour un Mac Apple (M1 et suivants), remplace `x64` par `arm64`. Pour la version web : `npm run web:build -- --base=./`, le site est créé dans `dist`.

## Licence

Apache 2.0, voir [LICENSE.md](./LICENSE.md) et [NOTICE](./NOTICE).

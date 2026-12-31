# VAL BENIE WIFI ZONE — Portail captif MikroTik

Portail captif basé sur le projet de portail MikroTik existant, adapté à l'identité VAL BENIE WIFI ZONE.

## Configuration

Tout le contenu commercial se règle dans **config.js** :
- nom et slogan ;
- forfaits, validités et prix ;
- annonces ;
- point de vente et coordonnées.

Les tarifs et contacts sont volontairement laissés vides tant qu'ils ne sont pas confirmés par le client. Ne pas publier de coordonnées ou de prix supposés.

## Installation sur le routeur

1. Sauvegarder le dossier hotspot actuel depuis Winbox > Files.
2. Téléverser le contenu de ce dépôt dans le dossier hotspot utilisé par le serveur.
3. Dans **IP > Hotspot > Server Profiles**, vérifier le champ **HTML Directory**.
4. Tester la connexion avec un ticket réel sur téléphone et ordinateur.

## Pages principales

- `login.html` : authentification, forfaits et informations ;
- `status.html` : temps restant, consommation et déconnexion ;
- `logout.html` : résumé de session ;
- `error.html` : erreurs et aide.

## Notes techniques

- Les variables MikroTik (`$(...)`) et le flux CHAP sont conservés.
- JavaScript ES5 pour rester compatible avec les appareils anciens.
- Les ressources sont locales ; le portail ne dépend pas d'un CDN externe.

## À valider avant livraison

- tarifs et validités exacts ;
- numéros de contact / WhatsApp ;
- point de vente et horaires ;
- test complet du ticket sur le routeur cible.

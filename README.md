# Site Optiprocess — documentation

Site vitrine multipage d'Optiprocess (optimisation des processus, automatisation no-code et IA, Vendée · Deux-Sèvres).
Site statique : HTML + CSS + un petit script, sans outil de compilation. Il s'ouvre et s'héberge tel quel.

Aperçu en ligne (artefact privé) : https://claude.ai/artifact/3Gkv2fArUF7MAbUrF3uk1p

## Pages

| Fichier | Onglet du menu | Contenu |
|---|---|---|
| `index.html` | Accueil | Accroche, « Du constat au résultat », 4 leviers, les deux solutions, zone d'intervention, appel au contact |
| `industrie.html` | Solution pour l'industrie | Gestion des flux, Pilotys (système qualité), galerie « Pilotys en images », flux et qualité pilotés ensemble |
| `artisans.html` | Solution pour les artisans | Devis semi-automatique (IA), développements sur mesure (facture, relances, suivi de chantier, planning), déroulé en 4 étapes |
| `methode.html` | Méthode | Audit, conception, mise en œuvre, suivi ; principes de chaque mission |
| `contact.html` | Me contacter | Formulaire de contact + adresse e-mail |
| `mentions-legales.html` | (pied de page) | Éditeur, hébergeur, données personnelles, cookies |

## Dossiers

- `css/style.css` : toute la mise en forme (couleurs bleu marine / turquoise, polices Sora et Source Sans 3, thème sombre automatique).
- `js/contact.js` : formulaire de contact (utilisé uniquement par `contact.html`).
- `img/` : captures de Pilotys tirées de la présentation commerciale. Les noms de site, de personnes, de fichiers, les libellés « MTO » / « ligne Asc » et le graphique « Efficience & effectivité » y sont floutés.

## Logos (`logos/`)

Déclinaisons du logo du site, avec le texte « Optiprocess ». Trois versions de couleur :

| Version | Usage |
|---|---|
| `marine` | Fond bleu marine intégré : favicon, réseaux sociaux, icône d'application |
| `clair` | Fond transparent, symbole et texte bleu marine : documents, devis, fonds blancs |
| `blanc` | Fond transparent, symbole et texte blancs : fonds sombres ou photos |

- `logos/svg/` : formats vectoriels (impression, agrandissement sans perte)
  - `icone-marine.svg`, `icone-clair.svg`, `icone-blanc.svg` : symbole seul
  - `logo-horizontal-marine.svg`, `logo-horizontal-clair.svg`, `logo-horizontal-blanc.svg` : symbole + « Optiprocess »
  - Le texte des SVG utilise la police **Sora** : sur un ordinateur où elle n'est pas installée, une police de remplacement s'affiche. Pour un document ou un imprimeur, préférer les PNG ou installer Sora (Google Fonts).
- `logos/png/` : images prêtes à l'emploi
  - `icone-marine-16` à `icone-marine-1024` : 16, 32, 48, 64, 128, 180 (Apple), 192 (Android), 256, 512, 1024 px
  - `icone-clair-256/512`, `icone-blanc-256/512`
  - `logo-horizontal-{marine|clair|blanc}-{600|1200|2400}` : largeur en pixels
- `logos/favicon.ico` : icône d'onglet du navigateur (16, 32, 48 et 256 px)

Le favicon est déjà branché dans le `<head>` de chaque page (`logos/favicon.ico`, `logos/svg/icone-marine.svg` et `logos/png/icone-marine-180.png` pour les iPhone). Garder le dossier `logos/` lors de la mise en ligne.

## Formulaire de contact

Le formulaire **envoie directement le message** à jm-optiprocess@outlook.com grâce au service gratuit **FormSubmit** (formsubmit.co), sans compte et sans ouvrir la messagerie du visiteur. Réglage dans `js/contact.js` (constante `TO`).

- **Activation (une seule fois)** : au tout premier envoi depuis le site en ligne, FormSubmit envoie un e-mail « Activate Form » à jm-optiprocess@outlook.com. Cliquer sur le lien qu'il contient ; les messages suivants arrivent ensuite normalement (vérifier aussi les courriers indésirables).
- **Anti-spam** : un champ caché piège les robots.
- **Si l'envoi échoue** (réseau, service indisponible), le texte du message s'affiche avec un bouton « Copier » pour l'envoyer à la main.
- **Masquer l'adresse** (facultatif) : après activation, FormSubmit fournit un identifiant aléatoire à mettre à la place de l'adresse dans `ENDPOINT`.

Le sujet se présélectionne selon le lien suivi :

| Lien | Sujet sélectionné |
|---|---|
| `contact.html#echange` | Échange de 30 minutes |
| `contact.html#flux` | Gestion des flux |
| `contact.html#pilotys` | Pilotys |
| `contact.html#devis` | Devis semi-automatique |
| `contact.html#specifique` | Développement spécifique artisan |
| `contact.html#processus` | Optimisation de processus |
| `contact.html#automatisation` | Automatisation et IA |

Pour recevoir les messages sans passer par la messagerie du visiteur, il faudra brancher un service de formulaire (Formspree, Tally, Make, etc.) chez l'hébergeur.

## À compléter avant la mise en ligne

Dans `mentions-legales.html` (champs en pointillés) :
- SIREN / SIRET
- Adresse de l'activité

## Nom de domaine : jm-optiprocess.fr

Le site est hébergé par GitHub Pages (dépôt jonathan85490/optiprocess) et servi sur **https://jm-optiprocess.fr/** grâce au fichier `CNAME`.

Enregistrements DNS à créer chez le registraire :

| Type | Nom | Valeur |
|---|---|---|
| A | @ (jm-optiprocess.fr) | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | jonathan85490.github.io. |
| TXT | @ | google-site-verification=pCJpXeDtp00gLUBUuiFzTdtuWzYa99NJvK553GfY7zs |

L'enregistrement TXT prouve à Google Search Console que le domaine vous appartient (propriété « Domaine » jm-optiprocess.fr, validée le 21/12/2026, sitemap soumis) : **ne pas le supprimer**. Les enregistrements DNS sont gérés dans Wix (Domaines → … → Gérer les enregistrements DNS) ; Wix ne propose pas les enregistrements AAAA, ils ne sont pas indispensables.

Supprimer les enregistrements A/AAAA ou la redirection « parking » créés par défaut par le registraire. Puis dans GitHub : Settings → Pages → Custom domain = `jm-optiprocess.fr`, et cocher **Enforce HTTPS** dès que la case est disponible (certificat créé automatiquement, jusqu'à 24 h).

## Référencement

- Chaque page a un titre (moins de 60 caractères) et une description (moins de 160) qui lui sont propres.
- Adresse canonique, balises Open Graph et image de partage (`logos/png/partage-optiprocess.png`, 1200 × 630) pour LinkedIn, Facebook, WhatsApp…
- Données structurées schema.org (`ProfessionalService`) sur l'accueil : nom, services, zone d'intervention, contact.
- `sitemap.xml` (liste des pages) et `robots.txt`. La page des mentions légales est exclue des résultats (`noindex`).
- Les balises, le sitemap et robots.txt contiennent l'adresse du site : à mettre à jour si l'adresse change (par exemple lors de l'achat d'un nom de domaine).

Après la mise en ligne : déclarer le site dans **Google Search Console** (search.google.com/search-console), y soumettre `sitemap.xml`, et créer une fiche **Google Business Profile** pour apparaître dans les recherches locales (Vendée, Deux-Sèvres).

## Modifier le site

- **Un texte** : ouvrir la page `.html` concernée et modifier le texte entre les balises.
- **Le menu** : il est répété en haut de chaque page (bloc `<nav class="nav">`). Une modification du menu doit être faite dans les 6 fichiers.
- **Le pied de page** : idem, bloc `<footer>` dans chaque page.
- **Les couleurs** : variables en haut de `css/style.css` (`--navy`, `--teal`, etc.).
- **Une image** : remplacer le fichier dans `img/` en gardant le même nom, ou changer le `src` de la balise `<img>`.

## Prévisualiser

Double-cliquer sur `index.html` suffit pour la plupart des pages. Les liens entre pages et le formulaire fonctionnent aussi en local.

## Mettre en ligne

Copier tout le contenu de ce dossier (pages, `css/`, `js/`, `img/`) à la racine de l'hébergement (OVH, o2switch, Netlify, GitHub Pages…). `index.html` est la page d'accueil. Ce fichier `README.md` n'a pas besoin d'être mis en ligne.

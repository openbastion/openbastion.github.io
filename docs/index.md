---
layout: home

hero:
  name: OpenBastion
  text: Accès à privilèges, proxifiés et audités
  tagline: "PAM open source, cloud-native, écrit en Go. L’opérateur n’a jamais le mot de passe de la cible : toute connexion passe par un proxy, toute session est enregistrée et auditée."
  actions:
    - theme: brand
      text: Lire la documentation
      link: /documentation
    - theme: alt
      text: Feuille de route
      link: /roadmap
    - theme: alt
      text: Code source
      link: https://github.com/openbastion/openbastion

features:
  - icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 8.2-8.2M16 7l2.5 2.5M13.5 9.5l2 2"/></svg>'
    title: Le secret ne traverse jamais le control plane
    details: Seul un proxy authentifié par mTLS échange un jeton de scope à usage unique contre un credential éphémère, directement auprès du Vault. Le control plane autorise ; il ne voit jamais le secret (ADR-0003).
  - icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M10 2h4"/></svg>'
    title: Zero Standing Privilege
    details: Aucun mot de passe permanent entre les mains d’un opérateur. Le credential est éphémère, le scope à usage unique, la rotation planifiée ou après usage, le chiffrement en enveloppe AES-256-GCM.
  - icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
    title: Full Auditability
    details: "Journal d’audit chaîné et à clé (HMAC) : une ligne modifiée, déplacée ou recalculée se détecte. Les commandes d’une session sont chiffrées au repos et rejouables en texte."
  - icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3M12.5 15H17"/></svg>'
    title: Premier incrément vertical
    details: Le dépôt contient la tranche qui prouve l’invariant — SSH, SFTP et SCP de bout en bout. Le reste du périmètre est séquencé sur la feuille de route, pas encore construit.
---

## Parcourir la documentation

Chaque section correspond à un dossier de `docs/` dans le dépôt principal : la page d’index d’une section annonce ce qu’elle contient et ce qui reste à écrire.

| Section | Ce que vous y trouverez |
|---|---|
| [Documentation](/documentation) | L’index complet : entrée par public, entrée par section, correspondance avec les anciens documents numérotés |
| [Architecture](/architecture/) | Vue d’ensemble, principes et invariant, diagrammes C4 (contexte, conteneurs, composants), déploiement, modèle de données |
| [Sécurité](/security/) | Modèle de menace, sécurité par domaine (transport, identité, secrets, audit, proxy, durcissement), limites connues |
| [Déploiement](/deployment/) | Prérequis, installation, configuration, mTLS interne, haute disponibilité, sauvegardes, reprise d’activité, mise à jour, dépannage |
| [Administration](/administration/) | Comptes privilégiés, politiques d’accès, workflows d’approbation et break-glass, enregistrement des sessions, fédération d’identité, audit |
| [Guide utilisateur](/user-guide/) | Le parcours de l’opérateur, de la connexion à la consultation de ses sessions |
| [API](/api/) | Conventions, spécification OpenAPI de l’API publique, contrats entre services |
| [Décisions d’architecture](/adr/) | Les ADR, un fichier par décision : contexte, décision, conséquences, alternatives écartées |
| [Développement](/development/) | Prérequis, environnement local, arborescence du dépôt, tests, contribution |
| [Exploitation](/operations/) | Index d’exploitation : ce qui est décrit ailleurs, et les pages prévues |
| [Conformité](/compliance/) | Index de conformité : ce qui est décrit ailleurs, et les pages prévues |

## Par public

| Vous êtes… | Commencez par |
|---|---|
| Opérateur — vous demandez et utilisez une session | [Guide utilisateur](/user-guide/) |
| Administrateur de la plateforme | [Déploiement](/deployment/), puis [Administration](/administration/) |
| Responsable sécurité, auditeur | [Sécurité](/security/), [Audit et conformité](/administration/audit-and-compliance), [Conformité](/compliance/) |
| SRE, exploitation | [Haute disponibilité](/deployment/high-availability), [Reprise d’activité](/deployment/disaster-recovery), [Exploitation](/operations/) |
| Contributeur | [Développement](/development/), [Architecture](/architecture/), [ADR](/adr/), [API](/api/) |

## État du projet

OpenBastion est en cours d’implémentation du MVP (version `0.0.1-dev`, licence [GNU AGPL v3.0 only](/licensing/), `AGPL-3.0-only`). Ce que décrit cette documentation est ce que fait le code ; ce qui est prévu sans être construit est listé sur la [feuille de route](/roadmap) et dans les index de section.

- Les garanties que le MVP tient réellement : [Vue d’ensemble de la sécurité](/security/security-overview)
- **Ce que le MVP ne garantit pas encore** — à lire avant toute mise en production : [Limites connues](/security/known-limitations)
- L’état réel, les chiffres de tests et les écarts assumés : [NOTES_SANDBOX.md](https://github.com/openbastion/openbastion/blob/main/NOTES_SANDBOX.md)

## Ce site

Le contenu vient du dossier `docs/` du dépôt [openbastion/openbastion](https://github.com/openbastion/openbastion) et est repris ici par `scripts/sync-docs.sh` ; seules cette page d’accueil, la configuration du site et les fichiers publics sont écrits dans ce dépôt. Une correction de fond se fait donc en amont, dans le dépôt principal.

La recherche est fournie par DocSearch (Algolia) lorsqu’il est configuré, sinon par la recherche locale de VitePress : elle couvre les titres et le texte de toutes les pages.

## Identité visuelle

Le site reprend le symbole du produit, le bouclier coché de l’Admin UI et du portail, et la charte « OpenBastion Infrastructure » ([ADR-0073](/adr/0073-l-admin-ui-adopte-un-systeme-de-conception-et-une-experience-operateur-progressive)) : bleu `#0B5ED7` en thème clair, cyan `#00D1FF` sur navy en thème sombre, Inter et IBM Plex Mono.

<div class="ob-brand-gallery">
  <figure>
    <img src="/brand/usage/site.webp" alt="En-tête de la documentation : logotype OpenBastion dans la barre de navigation et grand symbole dans le héros" width="1440" height="900" loading="lazy" decoding="async">
    <figcaption><strong>Site et documentation</strong>Logotype horizontal dans la barre de navigation, symbole seul en grand format.</figcaption>
  </figure>
  <figure>
    <img src="/brand/usage/tab.webp" alt="Onglet de navigateur avec le favicon OpenBastion, et le symbole à 16, 32 et 64 pixels" width="1440" height="900" loading="lazy" decoding="async">
    <figcaption><strong>Favicon</strong>Coupe petite taille sous 48 px : bouclier agrandi, trait épaissi.</figcaption>
  </figure>
  <figure>
    <img src="/brand/usage/term.webp" alt="Terminal affichant l’aide de openbastion-cli, avec le symbole en version sombre" width="1440" height="900" loading="lazy" decoding="async">
    <figcaption><strong>Ligne de commande</strong>Tuile cyan et trait navy sur les fonds sombres.</figcaption>
  </figure>
  <figure>
    <img src="/brand/usage/readme.webp" alt="README GitHub en thème sombre avec le logotype OpenBastion et les badges de licence AGPL-3.0-only, Go et DCO" width="1440" height="900" loading="lazy" decoding="async">
    <figcaption><strong>README du dépôt</strong>Logotype sombre au-dessus de la description et des badges.</figcaption>
  </figure>
  <figure>
    <img src="/brand/usage/icon.webp" alt="Icône d’application, autocollants sur un ordinateur portable et symbole en trait seul" width="1440" height="900" loading="lazy" decoding="async">
    <figcaption><strong>Icône et objets</strong>Icône d’application, autocollants, et trait seul pour les fonds déjà colorés.</figcaption>
  </figure>
  <figure class="wide">
    <img src="/brand/og-image.png" alt="Image de partage : logotype OpenBastion, « Accès à privilèges, proxifiés et audités » et openbastion.github.io sur fond navy" width="1200" height="630" loading="lazy" decoding="async">
    <figcaption><strong>Aperçu de lien</strong>Image affichée quand une page du site est partagée (Open Graph).</figcaption>
  </figure>
</div>

Fichiers SVG à réutiliser :

<ul class="ob-brand-files">
  <li><a href="/brand/openbastion-symbol.svg" download><img src="/brand/openbastion-symbol.svg" alt="">Symbole</a></li>
  <li><a href="/brand/openbastion-symbol-dark.svg" download><img src="/brand/openbastion-symbol-dark.svg" alt="">Symbole, fond sombre</a></li>
  <li><a href="/brand/openbastion-symbol-small.svg" download><img src="/brand/openbastion-symbol-small.svg" alt="">Petite taille</a></li>
  <li><a href="/brand/openbastion-lockup.svg" download><img src="/brand/openbastion-symbol.svg" alt="">Logotype horizontal</a></li>
  <li><a href="/brand/openbastion-lockup-dark.svg" download><img src="/brand/openbastion-symbol-dark.svg" alt="">Logotype, fond sombre</a></li>
  <li><a href="/brand/openbastion-stacked.svg" download><img src="/brand/openbastion-symbol.svg" alt="">Logotype empilé</a></li>
  <li><a href="/brand/openbastion-mark.svg" download><img src="/brand/openbastion-mark.svg" alt="">Trait seul</a></li>
</ul>

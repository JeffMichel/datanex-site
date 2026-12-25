# DATANEX — site officiel

Site vitrine une page de **DATANEX**, le média tech de Michel Jefferson (JeffMichel).
HTML, CSS et JavaScript statiques : aucun framework, aucun build, aucune base de données.

- En ligne (cible) : https://datanex-tech.netlify.app/
- TikTok : https://www.tiktok.com/@datanex.tech
- GitHub : https://github.com/JeffMichel

## Structure

```
index.html               page unique (hero, thèmes, épisodes, à propos, pied de page)
assets/css/styles.css    styles et responsive (mobile d'abord)
assets/js/episodes.js    DONNÉES des épisodes (à modifier pour ajouter une vidéo)
assets/js/main.js        rendu des cartes, animations, réseau du hero
assets/brand/            logo horizontal, symbole, extrait du brand kit
assets/fonts/            Archivo Black et Inter (woff2, servies en local)
assets/img/              image Open Graph 1200×630 et icône Apple
favicon.svg, favicon.ico icônes du site
netlify.toml             configuration Netlify (publication, en-têtes, cache, CSP)
tools/                   sources des images (carte Open Graph, icône)
```

## Ajouter un épisode

Ouvrir `assets/js/episodes.js` et ajouter un objet en tête du tableau :

```js
{
  number: 3,
  title: "Titre de l’épisode",
  summary: "Une ou deux phrases qui résument la vidéo.",
  tags: ["Réseaux", "Cyber"],
  duration: "40 s",
  url: "https://www.tiktok.com/@datanex.tech", // ou le lien direct de la vidéo
  art: "generic", // 'message' | 'ip' | 'generic'
}
```

Le nombre d'épisodes affiché se met à jour tout seul.

## Déploiement Netlify

### Option A — dépôt GitHub connecté (déploiement automatique)

1. Pousser ce dépôt sur GitHub (compte `JeffMichel`).
2. Dans Netlify : **Add new site → Import an existing project → GitHub** → choisir le dépôt.
3. Build command : *vide* — Publish directory : `.` (déjà décrit dans `netlify.toml`).
4. Chaque `git push` sur la branche principale redéploie le site.

### Option B — déploiement en ligne de commande

Avec un jeton personnel Netlify (**User settings → Applications → Personal access tokens**) :

```bash
export NETLIFY_AUTH_TOKEN="<jeton>"
npx netlify-cli deploy --prod --dir .
```

Ne jamais écrire le jeton dans un fichier du dépôt.

### Domaine

Les balises `canonical`, Open Graph et Twitter utilisent `https://datanex-tech.netlify.app/`.
Si le site est publié sous un autre nom (par exemple `datanex.netlify.app`), remplacer cette
adresse dans `index.html` (balises `link[rel=canonical]`, `og:url`, `og:image`, `twitter:image`).

## Régénérer les images

- `assets/img/og-image.png` : ouvrir `tools/og-card.html` dans un navigateur à 1200×630 px et capturer la page.
- `assets/img/apple-touch-icon.png` (180×180) et `favicon.ico` : ouvrir `tools/icon.html`.

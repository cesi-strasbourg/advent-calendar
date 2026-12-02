# Les 24 portes du CESI

Site statique (GitHub Pages) : `index.html`, `style.css`, `app.js`, `data.js`, `assets/`.

## Architecture du partage LinkedIn
LinkedIn n'exécute pas de JavaScript : il lit les balises `og:*` de l'URL partagée.
Chaque jour a donc sa page statique :

    jour-12/index.html      -> balises og:title / og:image / og:url (devinette, SANS la réponse)
                               + redirection immédiate vers ../#jour-12
    assets/og/jour-12.png   -> visuel 1200×627 (devinette + logo CESI)

Le bouton « Partager sur LinkedIn » envoie `…/jour-12/`. Un visiteur arrive sur le calendrier,
la porte s'ouvre (ou un message « pas encore » si le jour est verrouillé).

## Mise en ligne
1. Dans `data.js`, renseigner `baseUrl` (ex. `https://compte.github.io/avent-cesi/`).
2. `pip install playwright && playwright install chromium`
3. `python3 tools/build.py` (ou `--base-url URL`) : régénère les 24 pages `jour-N/` et les images OG.
4. Pousser sur GitHub, activer Pages. Tester une URL sur https://www.linkedin.com/post-inspector/ (vide le cache LinkedIn).

## Modifier un contenu
Tout est dans `data.js` (devinette, métier, `url` de la formation). Relancer `tools/build.py` après modification.

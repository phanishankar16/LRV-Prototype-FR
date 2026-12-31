# Le Référentiel Végétal prototype

## See the demo

[Open the live prototype](https://phanishankar16.github.io/LRV-Prototype-FR/)

This public preview is an early bilingual website concept for client review.

## Run locally

Keep the repository files together, then run this command from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://localhost:8000`. The page loads its images and fonts from `prototype/assets/`.

## Rebuild the page

Requires Node.js and no third-party packages:

```sh
node prototype/build.cjs
```

This writes `index.html` at the repository root and keeps the asset references under `prototype/assets/`.

## Prototype scope

- The bilingual demo illustrates the homepage, sample recipe discovery, training content, and a 115-person service walkthrough with draft menu and order screens.
- Recipes, nutrition, allergens, prices, portions, textures, and operational calculations are illustrative sample data. They are not validated for clinical or production use.
- The service, menu, stock, and order interactions are demonstrations. There is no production backend, account system, live supplier data, payment handling, or external order submission.
- The latest client direction prioritizes the responsive bilingual website and its recipe, resource, and training experience. Native apps and broader kitchen automation are future development.
- Some dish visuals are generated concept studies, not documentary photos of tested dishes or institutional kitchens. Replace them with approved authentic photography before production.
- This prototype is marked `noindex,nofollow`; review that setting before a public marketing or SEO launch.
- Photo and font credits, licences, and generated image provenance are recorded in [`prototype/visual-credits.txt`](prototype/visual-credits.txt) and the licence files under `prototype/assets/`.


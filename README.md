# Le Référentiel Végétal prototype

An interactive, bilingual website prototype for the Le Référentiel Végétal client brief.

## Open the demo

Open [`index.html`](index.html) in a browser. It works offline when the repository folder stays intact.

## Rebuild from source

Requires Node.js, with no third-party packages:

```sh
node prototype/build.cjs
```

The builder writes the self-contained demo to the repository root as `index.html`.

## Prototype notes

- Content, recipes, nutrition figures, prices and operational examples are illustrative demo data. They are not validated client content or clinical guidance.
- The interface includes French and English views, sample recipes, the 115-person service scenario, menu planning, training, and draft ordering flows.
- There is no account system, database, live supplier connection, payment processing, or external order submission.
- Photo and font credits, licences, and the provenance of generated dish studies are documented in [`prototype/visual-credits.txt`](prototype/visual-credits.txt) and the bundled licence files.


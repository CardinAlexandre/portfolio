# Portfolio

**My personal website, in French and English: [welcome.cardinalexandre.fr](https://welcome.cardinalexandre.fr/en/)**

I'm Alexandre Cardin, a .NET and React software engineer in Toulouse, France.

[![Home page of the site](docs/home.png)](https://welcome.cardinalexandre.fr/en/)

## Built with

React 19, TypeScript, Vite and Vitest. Served by nginx in Docker, on a Raspberry Pi.

## Technical choices

| Goal | Solution |
|---|---|
| Show the content right away, including to search engines | Each page is **rendered to HTML at build time**, then React takes over in the browser |
| Keep both languages in sync | Both share the same TypeScript type: a missing text **breaks the build** |
| Keep it simple | No router, UI library or CSS framework: four pages do not need them |
| Send nothing to third parties | Fonts are self-hosted, and a strict **Content Security Policy** only allows the site's own files |
| Update without fear | Tests run before each deployment, and the previous version **comes back automatically** if the new one does not respond |

## Run it

Requires Node 22.12 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm test` | Checks the pages, the internal links and both languages |
| `npm run build` | Checks the types and generates the site in `dist/` |

To run it as in production, on http://localhost:8080:

```bash
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio
```

## Structure

```
src/
├── content/          Texts in French and English
├── components/       Page sections, header and footer
├── pages/            Home, legal notice, 404
├── routes.ts         Site addresses
├── main.tsx          Browser entry point
└── entry-server.tsx  HTML rendering for the build
scripts/prerender.mjs Writes the HTML pages
public/               Resumes, icons, sitemap
```

## Deployment

The `Deploy` workflow is started by hand from GitHub Actions. It tests the site, builds an ARM image and deploys it over SSH.

## Credits

The [Hanken Grotesk and Young Serif](public/licences) fonts are under the SIL Open Font License.

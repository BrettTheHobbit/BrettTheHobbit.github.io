# brettthehobbit.github.io

My personal portfolio: who I am, where I've worked, and what I've built.

**Live site:** https://brettthehobbit.github.io/

I'm a Queen's computer science graduate (AI specialization), now doing a
Master of Management Analytics at Smith School of Business and looking for
analytics internships.

## Built with

- **React 18** and **Vite 5**
- **Tailwind CSS 3**, with a small custom palette and three typefaces:
  Fraunces (headings), Inter (body) and IBM Plex Mono (labels)
- **GitHub Actions**, which builds the site and publishes it to GitHub Pages
  on every push to `main`

## How it's organised

| Path | What's there |
|---|---|
| `src/components/` | One component per section (Hero, About, Experience, ...) |
| `src/data/` | The content: projects, experience, education and skills |
| `public/` | Files served as-is: my résumé and undergraduate thesis |

Adding a project means adding an entry to `src/data/projects.js`;
the page doesn't need to change.

## Running it locally

```bash
npm install
npm run dev      # local server with live reload
npm run lint     # check the code
npm run build    # production build in dist/
```

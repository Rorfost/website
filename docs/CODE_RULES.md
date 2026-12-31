# Code rules

- Use Astro components and static output by default.
- Keep content typed in `src/data/site.ts`.
- Use semantic HTML, visible focus states and native browser controls before adding JavaScript.
- Keep colors, type and shared elements in `src/styles/global.css`, and other styles in the component that uses them.
- Use the brand colors by name (`--ink`, `--blue`, `--sky`, `--mist`). Set `--accent` again in sections with another background.
- Run formatting, checks, build and smoke tests before opening a pull request.
- Do not add a backend, database, analytics or account features without an approved requirement.

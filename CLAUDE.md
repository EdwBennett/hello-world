# hello_world: Astro static site on GitHub Pages, growing into Starlight docs with Rust compiled to Wasm

## Status
- **Phase 1 (done):** a plain Astro static site in `web/`.
- **Phase 2 (current):** Starlight docs are enabled in `web/astro.config.mjs`, with doc pages in `web/src/content/docs/`. The Rust crate is a placeholder binary that nothing uses yet.
  - Math renders at build time with KaTeX: write `$...$` for inline math and `$$...$$` for display math in `.md`/`.mdx` pages. `remark-math` and `rehype-katex` are registered under `markdown` in `web/astro.config.mjs`, and Starlight's `customCss` loads `katex/dist/katex.min.css`. Astro 7 runs these plugins only with `@astrojs/markdown-remark` installed, so keep it as a dependency.
- **Phase 3:** compile Rust to Wasm and load it through Vite (`vite-plugin-wasm` and `vite-plugin-top-level-await`, also commented out).

Don't start work on a later phase unless I ask for it.

## Layout
- `web/`: the Astro project, with its own `package.json`. See `web/CLAUDE.md`.
- `crates/hello_world/`: the Rust crate. The Cargo workspace is the root `Cargo.toml`.
- `.github/workflows/deploy.yml`: on push to `main`, builds `web/` with `withastro/action` and deploys to GitHub Pages. CI doesn't build or test Rust.
- `docs/`: my notes. Not site content.

## Intentional scaffolding (keep, even if unused)
- The commented-out Vite plugins in `web/astro.config.mjs`
- The root `Cargo.toml` workspace and `crates/hello_world/`
- `.github/workflows/deploy.yml`
- `docs/`

Ask before deleting or renaming anything else you didn't create.

## Git
I do version control: staging, commits, branches, pushes. You may run read-only git (`status`, `diff`, `log`, `show`, `blame`) to understand the repo and review your changes. Don't run git commands that change the repo, its refs or its config. If a task needs one, give me the exact command to run. End each task with a list of the files you changed.

## Build, run and checks
The commands live in the README, imported here. After a change, run the checks listed under its "Checks" heading that match what you changed.

@README.md

Type checking (`astro check`) and Wasm-target checks belong to later phases. Don't install tools for them now.

## Constraints
- Static output only (`output: 'static'`). `site` is `https://edwbennett.github.io` and `base` is `/hello-world`: internal links and asset URLs must include the base (for example, through `import.meta.env.BASE_URL`).
- Ask before adding an npm package or a crate.

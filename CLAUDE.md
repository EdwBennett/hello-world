# Project Context & Architecture

## Tech Stack & Tool-Chain
This repository is structured to support a phased rollout of the following full tool-chain:
- **Frontend / Docs:** Astro, Starlight, TypeScript, Vite
- **Backend / Core Logic / Wasm:** Rust
- **Deployment:** GitHub Pages (static output / GitHub Actions)

## Hard Constraints (CRITICAL)

### 1. Git Operations (Strictly Forbidden)
- **Do NOT execute `git` commands:** Never invoke `git` via the Bash tool (`git status`, `git diff`, `git add`, `git commit`, `git checkout`, `git push`, etc.).
- **Do NOT ask about Git:** Never ask for permission to run `git` commands, stage files, or create commits.
- **User-Managed Version Control:** All version control operations are handled exclusively by the user.

### 2. Phased Evolution & Scaffolding Policy
- **Preserve Unused Scaffolding:** Existing directories, placeholder files, and configuration files (e.g., `Cargo.toml`, Rust crates, Vite plugins, GitHub workflows, or empty folders) are intentional architectural anchors for future phases of the tool-chain.
- **No Unsolicited Deletions:** **NEVER** delete, rename, or "clean up" files, directories, dependencies, or config blocks just because they appear unused, unreferenced, or inactive in the current build.
- **Ask First:** If an unused file, directory, or configuration causes a build conflict or appears genuinely obsolete, **stop and ask for explicit confirmation** before removing or modifying it.

## Coding Conventions
- **TypeScript:** Prefer strict typing (`strict: true`). Avoid `any`; use `unknown` or explicit interfaces/types.
- **Astro & Starlight:** Follow standard Starlight content collection schemas (`src/content/config.ts`) and keep Markdown/MDX documentation frontmatter valid.
- **Rust:** Follow standard `rustfmt` and `clippy` idioms. Keep Rust modules decoupled so they can compile cleanly (e.g., for WebAssembly integration via Vite or standalone build tasks).
- **Build & Static Output:** Ensure all frontend assets and routing remain compatible with static site generation (SSG) for GitHub Pages (respecting `base` path configurations in `astro.config.mjs`).

## Agent Workflow Rules
1. **Use Built-in Inspection Tools:** To inspect files or search code, use `Read`, `Glob`, and `Grep`—never shell commands like `git status` or `git grep`.
2. **Check Existing Structure First:** Before creating new config files or directories, inspect the root and subdirectories to align with existing placeholders.
3. **Minimal Footprint:** Only install new packages or crates when directly required for the active task.
4. **Verify Builds:** Run the relevant build/check commands (e.g., `npm run build`, `astro check`, `cargo check`) after making changes to ensure active components do not regress.


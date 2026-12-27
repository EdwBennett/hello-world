# hello_world

An [Astro](https://astro.build) static site, deployed to GitHub Pages at
<https://edwbennett.github.io/hello-world/>. It will grow into
[Starlight](https://starlight.astro.build) docs with Rust compiled to WebAssembly.

## Layout

- `web/`: the Astro project, with its own `package.json`.
- `crates/hello_world/`: the Rust crate (a placeholder binary for now). The Cargo
  workspace is the root `Cargo.toml`.
- `.github/workflows/deploy.yml`: builds `web/` and deploys it to GitHub Pages on
  every push to `main`.

## Prerequisites

- Node.js 22.23.4 or later (CI uses Node 24)
- A Rust toolchain with `rustfmt` and `clippy`, for the crate

## Build and run the site

Run these from the repo root (or drop `--prefix web` and run them inside `web/`):

| Command                        | Action                                 |
| :----------------------------- | :------------------------------------- |
| `npm --prefix web install`     | Install dependencies                   |
| `npm --prefix web run dev`     | Start the dev server                   |
| `npm --prefix web run build`   | Build the static site into `web/dist/` |
| `npm --prefix web run preview` | Serve the built site locally           |

The site is served under the `/hello-world` base path, so locally it is at
<http://localhost:4321/hello-world/>, not the server root. Internal links and
asset URLs must include the base, for example through `import.meta.env.BASE_URL`.

### Dev server

Start the dev server in the foreground (stop it with Ctrl+C):

```sh
npm --prefix web run dev
```

Or run it in the background, from inside `web/`:

```sh
npx astro dev --background   # start
npx astro dev status         # check whether it is running
npx astro dev logs           # show its output
npx astro dev stop           # stop it
```

Either way, view the site at <http://localhost:4321/hello-world/>. For example,
the Primes page is at <http://localhost:4321/hello-world/primes/>. The server
reloads when you edit pages and restarts when you change `astro.config.mjs`.

## Rust crate

```sh
cargo run -p hello_world
```

## Checks

Run the checks that match what you changed:

- Site: `npm --prefix web run build`
- Rust: `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, `cargo test`

CI builds and deploys the site only; it doesn't build or test Rust.

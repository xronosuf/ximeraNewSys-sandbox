# Xronos local component development sandbox

This branch (`dev/local-components`) is a development experiment, not a replacement for the published template on main. It never deploys to GitHub Pages; the template's deploy workflow has been removed on this branch. See the [components development context](https://github.com/xronosuf/components/blob/main/XRONOS-DEVELOPMENT-CONTEXT.md).

## First run in Codespaces

Open a new Codespace from this branch (or switch an existing checkout to it and run the setup script). The devcontainer uses TeX Live and Node 22; initial setup clones the separate components repository into the ignored `.local-components/` directory and runs npm install. If automatic setup fails, read its output and run:

```bash
npm run setup
npm run build
npm run serve
```

In the Ports panel, open port 8000 in a browser and navigate to `/smoke-course.html`. Keep port visibility private. Test the inline answer (wrong then correct), reset, navigation, and compare the standalone activity at `/smoke/main.html`. These are local, ungraded tests; do not launch through Canvas or connect to a real Modulus service yet.

Use a second terminal for builds while the HTTP server is running. If the environment lacks a required executable, install it before retrying setup. Ghostscript and Sage will be needed for later fixtures; they are not required by this initial fixture.

## Local components, not registry releases

The sandbox root is an npm workspace containing all 16 package directories from `.local-components/`. npm links the component packages into node_modules; registry packages are still used for external dependencies. `npm run verify:local` checks the actual resolved directories, shared core and declared TeX/CSS assets. Never use npm ci with the old template lockfile; npm install updates it to the workspace layout. Review and commit the resulting lockfile after the first successful installation to stabilize external dependencies. The old agent 0.9.1 and math-expressions alpha96 overrides are retained provisionally for the existing Ximera API; not a claim of compatibility with current Modulus.

```bash
git -C .local-components status
git -C .local-components switch -c dev/my-feature
# Edit source in .local-components/...
npm run build
# Refresh the browser.
```

The inner checkout is a real independent Git repository, with its own branches/commits. The setup script deliberately never pulls or resets an existing checkout. Commit component changes from inside it; sandbox fixtures/build tooling are committed in the outer repo. If manifests change, rerun npm install and verify:local. If switching to a different revision, check for stale nested node_modules if verification fails.

`npm run build` regenerates class files from the local dtx sources, verifies local package resolution, cleans dist and staging, builds using the local tex4npm CLI, and checks expected artifacts and the inline answer marker. The build transcript is saved in .dev-logs/build.log. This is intentionally a clean build, not watch mode. It does not apply Jeff's patches, copy static files, append custom CSS or produce tagged PDFs. The existing src/, latex/, static/ and original accessibility examples remain available for reference but the active source root is src-dev/. Add separate fixtures as we test components, not site-wide workarounds. All npm components are staged/bundled; the minimal fixture activates only its required LaTeX package so we can establish a stock baseline before designing default loading.

The template uses a floating TeX Live image; pin a known working version after validation. No live build or browser test has been completed at the time this branch was created. Any failure is useful evidence; retain the output rather than silently applying the old workflow patches.

## Optional component unit tests

```bash
npm run test:components
```

This uses workspace scripts where present; failures in existing tests need investigation. Tests do not prove complete Ximera feature behavior or LMS integration.

## Feature regression suite

See [FEATURE-TESTING.md](FEATURE-TESTING.md). The normal build now includes `feature-course.html`; isolated builds and their results index use `npm run test:features` and `npm run serve:features` (port 8001). Exploratory probes are excluded from the normal build.

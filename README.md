# Poolmax website

| Where | What |
| --- | --- |
| `site/` | The website. Edit files here. |
| `site/index.html` | The home page and the three product pages, one `<template>` each. The build writes `index.html` (home), `covers.html`, `solar.html` and `salt.html` from it, each with its own text, search title, description and structured data (company and FAQ). |
| `scripts/` | Build, check and publish steps |
| `production` branch | The finished site that Hostinger serves. Written by GitHub, never edited by hand. |

## How a change goes live

1. A pull request changes files in `site/`.
2. GitHub builds the site and checks it: missing files, broken section links, script errors, blank pages. Leftover `[YOUR ...]` text shows as a warning.
3. Merging to `main` runs the checks again, then puts the built site on `production`.
4. Hostinger sees the new commit on `production` and updates the site.

To undo a change, open its merged pull request, click **Revert**, and merge the pull request that creates.

## Run it on your computer

```sh
CHROME=/path/to/chrome node scripts/build.mjs
CHROME=/path/to/chrome node scripts/check.mjs
```

Open `dist/index.html` in a browser to see the result.

## Hostinger settings

Use a new Hostinger website, because a deployment deletes files that are not in the repository.

- Branch: `production`
- Source directory: `./`
- Deploy directory: `public_html`
- Auto-deployment: on

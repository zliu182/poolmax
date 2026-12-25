# Poolmax website

| Where | What |
| --- | --- |
| `site/` | The website. Edit files here. |
| `scripts/` | Build, check and publish steps |
| `production` branch | The finished site that Hostinger serves. Written by GitHub, never edited by hand. |

## How a change goes live

1. A pull request changes files in `site/`.
2. GitHub builds the site and checks it: missing files, broken section links, script errors, blank pages. Leftover `[YOUR ...]` text shows as a warning. Visitors don't see those rows until the text is replaced.
3. Merging to `main` runs the checks again, then puts the built site on `production`.
4. Hostinger sees the new commit on `production` and updates the site.

To undo a change, open its merged pull request, click **Revert**, and merge the pull request that creates.

## Run it on your computer

```sh
node scripts/build.mjs
CHROME=/path/to/chrome node scripts/check.mjs
```

Open `dist/index.html` in a browser to see the result.

## Hostinger settings

The site's address is `poolmaxpool.ca`. A deployment deletes files in the deploy directory that are not in the repository, so back up anything already there first.

- Branch: `production`
- Source directory: `./`
- Deploy directory: `public_html`
- Auto-deployment: on

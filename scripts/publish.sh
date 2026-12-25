#!/usr/bin/env bash
# Commits dist/ to the production branch, which holds only the finished site.
# Hostinger deploys that branch. Run by GitHub Actions after a merge to main.
set -euo pipefail

source_commit=$(git rev-parse --short HEAD)
out=$(mktemp -d)

if git ls-remote --exit-code origin refs/heads/production >/dev/null; then
  git fetch --depth=1 origin production
  git worktree add --detach "$out" FETCH_HEAD
else
  git worktree add --detach "$out"
  git -C "$out" checkout --orphan production-new
fi

git -C "$out" rm -rfq --ignore-unmatch .
cp -R dist/. "$out/"
git -C "$out" add -A

if git -C "$out" rev-parse -q --verify HEAD >/dev/null && git -C "$out" diff --cached --quiet; then
  echo "Site unchanged, nothing to publish."
  exit 0
fi

git -C "$out" -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit -qm "Publish $source_commit"
git -C "$out" push origin HEAD:refs/heads/production

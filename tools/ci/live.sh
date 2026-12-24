#!/bin/bash
# Run this after a push. It waits until your last commit is on the live site, 30 minutes at most.
cd "$(dirname "$0")/../.." || exit 1
REPO=cameronsinclairplp-del/Art-Of-Building
SITE=https://cameronsinclairplp-del.github.io/Art-Of-Building
want=$(git rev-parse HEAD); state="your commit is not in main yet"
for i in $(seq 1 115); do
  git fetch -q origin +main:refs/remotes/origin/main
  if git merge-base --is-ancestor "$want" origin/main; then state="your commit is in main, but not on the site yet"; fi
  live=$(curl -fsS -m 10 "$SITE/version.txt?$i$RANDOM" 2>/dev/null)
  if [ -n "$live" ] && git merge-base --is-ancestor "$want" "$live" 2>/dev/null; then echo "LIVE: $SITE/"; exit 0; fi
  bad=""
  while read -r sha url; do
    [ -n "$sha" ] && git merge-base --is-ancestor "$want" "$sha" 2>/dev/null && bad=$url
  done < <(gh api "repos/$REPO/actions/runs?per_page=5" --jq '.workflow_runs[] | select(.conclusion == "failure") | "\(.head_sha) \(.html_url)"' 2>/dev/null)
  if [ -n "$bad" ]; then echo "FAILED: $bad"; echo "Run bash tools/ci/check.sh here to see the reason."; exit 1; fi
  sleep 15
done
echo "NOT LIVE after 30 minutes: $state."; exit 1

---
name: deploy
description: Use when asked to push this portfolio to main, deploy it, ship it, or take it to production (matdev.site), in Spanish or English ("pusheá", "deployá", "llevalo a producción").
---

# Push and deploy matdev.site

## Core rule

`npm run deploy` publishes the **working tree**, not `main`: it builds `out/` from
whatever is on disk and rsyncs it to the server. Production must equal a pushed
commit, so the tree has to be clean and pushed **before** deploying.

## Steps

1. **Inspect:** `git fetch origin && git status -sb`
   - Modified tracked files or untracked files under `src/`, `public/`, `deploy/`
     → they would ship. Ask the user whether they belong in this release; never
     deploy them uncommitted.
   - Untracked docs or notes from other work (e.g. `docs/superpowers/**`) → leave
     them out of commits; they don't affect the build.
   - Behind `origin/main` → `git pull --ff-only` first. Never force-push.
2. **Commit** only the files for this release, by path:
   `git add -- <paths> && git commit -m "<type>: <summary>" -- <paths>`
   (conventional commits, no AI attribution). Never `git add -A` / `git add .`.
   Work that is not part of this release: `git stash push -u -- <paths>` before
   step 3, `git stash pop` after step 6.
3. **Check:** `npm run check` (build + tests). Fails → stop, fix, don't push.
4. **Push:** `git push origin main`. Then `git status -sb` must show
   `## main...origin/main` with nothing ahead or behind.
5. **Deploy:** `npm run deploy`. It re-runs the check, needs ssh access to
   `vps-produccion`, and ends with `Deployed to https://matdev.site`.
6. **Verify the new content is live**, not just a 200: pick a string this release
   added or changed and run `curl -fsS https://matdev.site/ | grep -c "<string>"`.
   0 → the deploy did not ship it; investigate before saying it's done.
   Release with no visible change (config, tests) → the script's final curl is
   enough; say so instead of inventing a string.

## Facts about this project

| Thing | Value |
|---|---|
| Repo / branch | `mateodev1/portfolio`, `main` |
| Server | ssh host `vps-produccion`, app dir `/home/mateo/apps/matdev` |
| Deploy script | `scripts/deploy.sh` (check → rsync `out/` → docker compose → curl) |
| Dev server | `next dev` builds into `.next-dev`, so build/deploy don't break it |

## If something fails

| Symptom | Do |
|---|---|
| `Missing tunnel config` | Server needs `deploy/README.md` setup; tell the user, don't improvise. |
| ssh / rsync error | Report it; nothing changed on the server unless rsync started. |
| `tunnel container is not running` / site not answering | Show `ssh vps-produccion "cd /home/mateo/apps/matdev && docker compose logs tunnel"` output to the user. |
| Bad release is live | Roll back: `git revert <sha>`, push, deploy again. Never reset or force-push `main`. |

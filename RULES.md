# BriefReady Team Rules

These rules keep all four contributors working in parallel without merge conflicts, broken contracts, or leaked secrets.

1. **Edit only your own files.** Coordinate before touching files owned by someone else.
2. **Ask before changing `shared/` or adding packages.** Both affect everyone's build and types.
3. **Never push to `main`.** Work on your own feature branch and open a pull request.
4. **Never force push.** Never rewrite shared history (`git push --force` / `--force-with-lease`).
5. **Never commit keys or secrets.** Keep `.env` and `.env.local` out of Git; only update `.env.example` with placeholder values.
6. **Run `npm run build` before committing.** Make sure TypeScript checks (`src`, `api`, `shared`) and the Vite build pass cleanly.

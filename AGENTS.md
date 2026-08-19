<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

- Install dependencies with `npm ci` (also run by the environment `install` script).
- Start the dev server with `npm run dev -- --hostname 0.0.0.0 --port 3000` or use the `dev-server` terminal.
- Lint with `npm run lint`; production build with `npm run build`.
- The app listens on port 3000. Verify the dashboard loads and that adding a service via the form updates the list.
- API smoke test: `curl -s http://localhost:3000/api/services | head`.

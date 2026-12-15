---
"create-cloudflare": patch
---

Use `pywrangler` commands in the generated `AGENTS.md` for Python projects

Python Workers are developed and deployed with `pywrangler`, which prepares Python packages before running Wrangler. The `AGENTS.md` file added to new Python projects now lists `uv run pywrangler dev`, `uv run pywrangler deploy`, and `uv run pywrangler types` instead of `npx wrangler` commands, and links to the Python Workers documentation instead of the Node.js compatibility page.

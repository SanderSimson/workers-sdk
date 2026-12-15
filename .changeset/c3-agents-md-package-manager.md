---
"create-cloudflare": patch
---

Use the detected package manager for commands in the generated `AGENTS.md`

Previously, the `AGENTS.md` file added to new Workers projects always listed commands such as `npx wrangler dev`, even when the project was created with pnpm, yarn, or bun. The commands now match the package manager that ran `create-cloudflare`, for example `pnpm wrangler dev` or `bunx wrangler dev`.

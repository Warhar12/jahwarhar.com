# jahwarhar.com website assistant (Cloudflare Worker)

A small Cloudflare Worker that answers visitors' questions using Claude, **only from the
site's own content** (`src/knowledge.ts`, generated from the pages). The widget on the site
(`assets/js/chatbot.js` + `assets/css/chatbot.css`) sends the chat to this Worker; the
Worker keeps the Claude API key secret.

- Model: `claude-opus-5-6` at `effort: "low"`, `max_tokens: 2000`. Claude Opus 5.6 needs
  the Console organisation's default 30-day data retention (not zero data retention).
- Refusal fallbacks are on (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`).
- The site content is sent as a cached system prompt (1-hour cache), so repeat questions
  read it at the cache price.
- Guards: only `https://jahwarhar.com` / `www` may call it (CORS + origin check), 8 messages
  per minute per visitor IP, 800 characters per message, last 10 messages kept.

## Set up (Dr J)

1. **Claude Console** (separate from claude.ai): sign in at https://platform.claude.com,
   add a small credit, set a monthly spend limit, and create an API key named
   `jahwarhar-chatbot`.
2. **Cloudflare dashboard** → Workers & Pages → Create → Import a repository → GitHub
   `Warhar12/jahwarhar.com`. Root directory: `chatbot-worker`. Deploy command:
   `npx wrangler deploy`.
3. In the new Worker → Settings → Variables and Secrets → add a **Secret** named
   `ANTHROPIC_API_KEY` and paste the key. Redeploy.
4. Copy the Worker URL (`https://jahwarhar-chatbot.<name>.workers.dev`).

## Put it on the site

Add before `</body>` on the pages that should show it:

```html
<script src="/assets/js/chatbot.js" data-endpoint="https://jahwarhar-chatbot.<name>.workers.dev" defer></script>
```

## After changing site content

```bash
python3 scripts/build_chat_knowledge.py   # rebuilds src/knowledge.ts
```

Commit; Cloudflare redeploys the Worker from the repository.

## Local test (no real API key needed)

```bash
cd chatbot-worker && npm install && npm run check
# .dev.vars: ANTHROPIC_API_KEY=..., optional ANTHROPIC_BASE_URL for a mock server
npx wrangler dev
```

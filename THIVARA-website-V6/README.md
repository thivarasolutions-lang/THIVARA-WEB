# THIVARA Solutions website

React + Vite + Tailwind. Deployed on Vercel.

```bash
npm install
npm run dev      # local
npm run build    # outputs dist/
```

**Never commit `node_modules/` or `dist/`** (they are in `.gitignore`). Vercel installs and builds them itself.

SEO files: `index.html` (meta, schema, crawler fallback), `public/robots.txt`, `public/sitemap.xml`, `vercel.json`.

## Chatbot
`src/components/ChatBot.jsx` (widget) · `src/chat/knowledge.js` (what it knows: edit answers here) · `src/chat/engine.js` (matching + quote flow).
Works with no setup. Optional AI mode: add `ANTHROPIC_API_KEY` in Vercel environment variables and redeploy; `api/chat.js` then answers questions the built-in rules can't. The key never reaches the browser.

## Chatbot languages
Understands English and Thanglish (Tamil in English letters, e.g. "website venum", "evlo aagum", "laptop work aagala") and replies in the same style. The header button (தமிழ் / EN) switches language. Add or edit answers in `src/chat/knowledge.js`: every intent has an `en` and a `ta` answer.

## Security notes
- `vercel.json` sets CSP, HSTS, X-Frame-Options, Permissions-Policy, COOP/CORP. If you add a new third-party script, font or image host, add it to the CSP there.
- Fonts are self-hosted (`@fontsource`), so no Google Fonts requests.
- `api/chat.js` checks Origin, content type, body size, rate limit and uses a 12 s timeout. For a hard limit, also add a rate-limit rule in Vercel Firewall for `/api/chat`.
- Set a monthly spend limit on the Anthropic key. Never commit `.env`.

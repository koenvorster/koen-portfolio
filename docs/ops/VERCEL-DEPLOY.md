# Vercel Deployment Guide — Koen Vorsters Portfolio

> **ADR-010**: Vercel is de gekozen productiehost. Zie `DECISIONS.md` ADR-010 voor de volledige beslissing.

---

## Vereisten

- Vercel account (koppel aan GitHub repo)
- Keycloak productie-instantie bereikbaar via HTTPS
- Upstash Redis account (voor contact inbox + rate limiting)
- Resend account (voor contact e-mails)
- Ollama server (optioneel — voor chat widget)

---

## Stap 1 — Vercel project aanmaken

```bash
# Installeer Vercel CLI (eenmalig)
npm i -g vercel

# Link de lokale repo aan een Vercel project
vercel link

# Of via de web UI: vercel.com/new → koppel GitHub repo
```

---

## Stap 2 — Environment Variables instellen

Ga naar **Vercel Dashboard → Project → Settings → Environment Variables** en voeg toe:

| Variabele | Waarde | Environments |
|-----------|--------|--------------|
| `NEXTAUTH_URL` | `https://koenvorsters.be` | Production |
| `NEXTAUTH_URL` | `https://$VERCEL_URL` | Preview |
| `NEXTAUTH_SECRET` | random 32+ chars (`openssl rand -base64 32`) | All |
| `KEYCLOAK_ISSUER` | `https://auth.vorsters.dev/realms/portfolio` | All |
| `KEYCLOAK_CLIENT_ID` | `portfolio-admin` | All |
| `KEYCLOAK_CLIENT_SECRET` | zie Keycloak admin console | All |
| `ADMIN_EMAIL` | `koen@vorsters.dev` | All |
| `RESEND_API_KEY` | `re_...` | All |
| `CONTACT_FROM_EMAIL` | `noreply@koenvorsters.be` | Production |
| `CONTACT_RECIPIENT_EMAIL` | `koen@vorsters.dev` | All |
| `UPSTASH_REDIS_REST_URL` | `https://...upstash.io` | All |
| `UPSTASH_REDIS_REST_TOKEN` | `...` | All |
| `OLLAMA_BASE_URL` | `https://ollama.vorsters.dev/v1` | Production |
| `OLLAMA_MODEL` | `llama3.2` | All |

> ⚠️ **Zet NOOIT** `.env.local` in de repo. Gebruik alleen `.env.example` als template.

---

## Stap 3 — Keycloak redirect URIs uitbreiden

Voeg in de Keycloak Admin Console (realm: portfolio, client: portfolio-admin) toe aan **Valid Redirect URIs**:

```
https://koenvorsters.be/api/auth/callback/keycloak
https://*.vercel.app/api/auth/callback/keycloak
```

En aan **Web Origins**:

```
https://koenvorsters.be
https://*.vercel.app
```

---

## Stap 4 — Deployen

```bash
# Deploy naar production
vercel --prod

# Of: push naar main branch → automatische Vercel deploy via GitHub integration
git push origin main
```

---

## Stap 5 — Custom domein configureren

1. Ga naar **Vercel Dashboard → Project → Settings → Domains**
2. Voeg `koenvorsters.be` toe
3. Configureer DNS bij je registrar:
   - `A` record → Vercel IP (zie Vercel dashboard)
   - Of `CNAME` → `cname.vercel-dns.com`
4. Vercel voegt automatisch SSL/TLS certificaat toe via Let's Encrypt

---

## Stap 6 — Verifieer productie

```bash
# Release check (lokaal met production env)
node scripts/release-check.js --skip-e2e --skip-lighthouse

# Of volledig:
node scripts/release-check.js
```

Verwacht resultaat: `✅ Release Decision: GO`

---

## Rollback procedure

```bash
# Vercel dashboard: Deployments → kies vorige deployment → Promote to Production

# Of via CLI:
vercel rollback [deployment-url]
```

---

## CI/CD — Automatische checks

Elke push naar `main` triggert via GitHub Actions:
- `ci.yml` — lint, typecheck, unit tests, build
- `e2e.yml` — Playwright E2E (als dev server beschikbaar)
- `quality.yml` — axe + Lighthouse (op production build)

---

## Troubleshooting

| Probleem | Oorzaak | Oplossing |
|---------|---------|-----------|
| 401 op `/api/auth/callback/keycloak` | `KEYCLOAK_ISSUER` incorrect | Controleer realm URL + client secret |
| Chat geeft 503 | Ollama server niet bereikbaar | Controleer `OLLAMA_BASE_URL` + server status |
| Redis errors | Upstash credentials verlopen | Vernieuw token in Upstash dashboard |
| Build faalt op Vercel | Env var ontbreekt | Check Vercel deployment logs → Functions |
| `NEXTAUTH_URL` mismatch | Preview deploy heeft verkeerde URL | Gebruik `https://$VERCEL_URL` voor preview env |

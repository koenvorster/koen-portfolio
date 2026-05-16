# Keycloak Setup Guide

Self-hosted SSO for the Koen Vorsters portfolio admin dashboard.

---

## Quick Start (lokaal)

### 1. Start Keycloak via Docker

```bash
docker compose up -d
```

Wacht ~60 seconden. Keycloak is klaar als dit werkt:

```bash
curl -s http://localhost:8180/health/ready
# {"status":"UP","checks":[...]}
```

Keycloak admin UI: **http://localhost:8180**  
Admin credentials: `admin` / `admin`

---

### 2. Genereer een client secret

1. Ga naar **http://localhost:8080** → log in als `admin`
2. Selecteer realm **portfolio** (linksboven dropdown)
3. Ga naar **Clients** → `portfolio-admin`
4. Tabblad **Credentials**
5. Klik **Regenerate** naast *Client secret*
6. Kopieer het secret

---

### 3. Maak de admin user aan

1. Ga naar **Users** → **Add user**
2. Vul in:
   - **Username**: `koen` (of jouw voorkeur)
   - **Email**: `koen@vorsters.dev`
   - **First name**: `Koen`
   - **Email verified**: ✅
3. Klik **Create**
4. Tabblad **Credentials** → stel een wachtwoord in → **Temporary: OFF**
5. Tabblad **Role mapping** → **Assign role** → selecteer `admin` → **Assign**

---

### 4. Configureer `.env.local`

Kopieer `.env.example` naar `.env.local` en vul in:

```bash
# Keycloak
KEYCLOAK_ISSUER=http://localhost:8080/realms/portfolio
KEYCLOAK_CLIENT_ID=portfolio-admin
KEYCLOAK_CLIENT_SECRET=<secret-uit-stap-2>

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<willekeurige-sterke-string>  # openssl rand -base64 32

# Admin fallback email (optioneel, als role mapping faalt)
ADMIN_EMAIL=koen@vorsters.dev
```

---

### 5. Start de portfolio dev server

```bash
npm run dev
```

Ga naar **http://localhost:3000/admin/dashboard** — je wordt doorgestuurd naar de Keycloak login.

---

## Productie (Vercel + externe Keycloak server)

### Keycloak op een VPS/server

Voorkeur: **Keycloak op dezelfde server als Redis**, of een dedicated VM.

```bash
# Voorbeeld: Keycloak op Ubuntu met Docker
docker run -d \
  --name keycloak \
  -p 8080:8080 \
  -e KEYCLOAK_ADMIN=admin \
  -e KEYCLOAK_ADMIN_PASSWORD=<sterk-wachtwoord> \
  quay.io/keycloak/keycloak:24.0.3 \
  start-dev
```

Voor productie gebruik `start` (niet `start-dev`) met een echte database:

```bash
docker run -d \
  --name keycloak \
  -p 8080:8080 \
  -e KEYCLOAK_ADMIN=admin \
  -e KEYCLOAK_ADMIN_PASSWORD=<sterk-wachtwoord> \
  -e KC_DB=postgres \
  -e KC_DB_URL=jdbc:postgresql://db:5432/keycloak \
  -e KC_DB_USERNAME=keycloak \
  -e KC_DB_PASSWORD=<db-wachtwoord> \
  -e KC_HOSTNAME=auth.koenvorsters.dev \
  quay.io/keycloak/keycloak:24.0.3 \
  start
```

### Realm importeren op server

```bash
# Kopieer realm-export.json naar de server
scp keycloak/realm-export.json user@server:/opt/keycloak/

# Import uitvoeren
docker exec portfolio-keycloak /opt/keycloak/bin/kc.sh import \
  --file /opt/keycloak/data/import/realm-export.json
```

### Vercel environment variables

Stel in via Vercel dashboard of CLI:

```
KEYCLOAK_ISSUER=https://auth.koenvorsters.dev/realms/portfolio
KEYCLOAK_CLIENT_ID=portfolio-admin
KEYCLOAK_CLIENT_SECRET=<productie-secret>
NEXTAUTH_URL=https://koenvorsters.dev
NEXTAUTH_SECRET=<productie-secret>
```

Voeg `https://koenvorsters.dev/*` toe aan de **Redirect URIs** van de client in Keycloak.

---

## Architectuurbeslissingen

| Keuze | Reden |
|---|---|
| Keycloak i.p.v. GitHub OAuth | Self-hosted, geen externe afhankelijkheid, uitbreidbaar naar meerdere users/rollen |
| Realm role `admin` | Schaalbaar — nieuwe admins krijgen gewoon de rol, geen code-wijziging nodig |
| `id_token_hint` bij logout | Sluit de Keycloak SSO-sessie correct af — voorkomt dat de user meteen opnieuw ingelogd is |
| `next-auth` v4 KeycloakProvider | OIDC discovery via `issuer` URL, geen handmatige endpoint-config nodig |
| Protocol mapper voor `realm_access` | Keycloak stuurt rollen standaard niet in userinfo — de mapper zorgt dat NextAuth ze ontvangt |

---

## Keycloak Realm aanpassen

Als je de realm wil aanpassen (nieuwe clients, rollen, enz.):

1. Maak wijzigingen in de Keycloak UI
2. Exporteer de realm: **Realm settings** → **Action** → **Partial export**
3. Sla op als `keycloak/realm-export.json` en commit

---

## Troubleshooting

### "invalid_client" bij login
→ Controleer `KEYCLOAK_CLIENT_ID` en `KEYCLOAK_CLIENT_SECRET` in `.env.local`

### "AccessDenied" na login
→ Controleer of de gebruiker de realm rol `admin` heeft (zie stap 3)

### Roles komen niet binnen in NextAuth
→ Controleer of de protocol mapper correct is geconfigureerd:
   - Client → `portfolio-admin` → **Client scopes** → dedicated scope → **Mappers**
   - Claim name moet `realm_access.roles` zijn (nested object)
   - "Add to ID token" en "Add to userinfo" moeten **ON** staan

### Keycloak start niet
```bash
docker compose logs keycloak
```
→ Controleer of poort 8080 vrij is: `netstat -an | grep 8080`

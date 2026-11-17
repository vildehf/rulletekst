# Filmklubben Rulletekst 🎬

**Filmen er slutt. Samtalen begynner.**

## Om prosjektet

Filmklubben Rulletekst er en nettside utviklet som et eksamensprosjekt høsten 2026.

Nettsiden lar besøkende lese filmartikler, se filmanmeldelser og melde seg på kommende filmkvelder.

Innholdet administreres gjennom Payload CMS.

## Teknologier

- Next.js og React
- TypeScript
- Payload CMS
- PostgreSQL
- Docker
- CSS

## Funksjonalitet

- Forside med redigerbare blokker som kan flyttes i Payload CMS
- Artikkeloversikt og egne artikkelsider
- Filmanmeldelser med terningkast og filminformasjon
- Bilder i artikler og anmeldelser
- Filmkvelder med påmeldingsskjema
- Kontroll som hindrer dobbeltpåmelding til samme filmkveld
- Forfatterinformasjon og publiseringsdato
- Navigasjon mellom sidene

## Slik starter du prosjektet lokalt

### 1. Forutsetninger

Du trenger Node.js, npm og Docker Desktop.

### 2. Installer avhengigheter

Åpne terminalen i prosjektmappen og kjør:

`npm install`

### 3. Konfigurer miljøvariabler

Lag en fil som heter `.env`, basert på `.env.example`.

Fyll inn følgende verdier:

- `PAYLOAD_SECRET`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_DB`

`DATABASE_URL` er allerede konfigurert i eksempelfilen for lokal utvikling.

**Ikke legg passord eller hemmelige nøkler i README-filen.**

### 4. Start databasen

`docker compose up -d`

### 5. Start utviklingsserveren

`npm run dev`

### 6. Åpne prosjektet

- Nettside: http://localhost:3000
- Payload CMS: http://localhost:3000/admin

## Database og innhold

Prosjektet bruker PostgreSQL gjennom Docker.

Ved oppstart med en ny, tom database vil eksisterende artikler, anmeldelser, filmkvelder og brukere ikke automatisk følge med. Databasen må ha riktig struktur, og eventuelle eksisterende data må gjenopprettes fra en sikkerhetskopi.

En databasekopi er laget separat. Gjenoppretting bør gjøres med forsiktighet og testes før innlevering.

## Produksjonsbygg

Prosjektet har følgende kommandoer:

- `npm run build`
- `npm run start`

Et fullstendig produksjonsbygg må kontrolleres før innlevering. Databasemigrasjoner må håndteres riktig.

## Administrasjon

Payload CMS brukes til å administrere:

- Artikler
- Filmanmeldelser
- Filmkvelder
- Påmeldinger
- Brukere og forfattere
- Forsidens innhold og blokker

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

- Forside med redigerbare blokker som kan legges til, fjernes og flyttes i Payload CMS
- Mulighet for flere filmkveldsbannere på forsiden
- Artikkeloversikt og egne artikkelsider
- Filmanmeldelser med terningkast og faktaboks
- Paginering av artikler og filmanmeldelser
- Automatisk generering av slug
- Bilder i artikkel- og anmeldelsestekster
- Filmkvelder med påmeldingsskjema
- Bekreftelse ved vellykket påmelding
- Kontroll som hindrer dobbeltpåmelding til samme filmkveld
- Stengt påmelding til tidligere filmkvelder
- Tilgangskontroll for påmeldingsopplysninger
- Forfatterinformasjon med profilbilde og publiseringsdato
- Navigasjon mellom sidene
- Responsivt design tilpasset mobil og desktop

## Slik starter du prosjektet lokalt

### 1. Forutsetninger

Du trenger Node.js, npm og Docker Desktop.

Anbefalt Node-versjon er angitt i `package.json`.

### 2. Installer avhengigheter

Åpne terminalen i prosjektmappen og kjør:

`npm ci`

### 3. Konfigurer miljøvariabler

Lag en fil som heter `.env`, basert på `.env.example`.

Fyll inn egne verdier for:

- `PAYLOAD_SECRET`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_DB`

`DATABASE_URL` er allerede konfigurert i eksempelfilen for lokal utvikling.

Den originale `.env`-filen følger ikke med leveransen av sikkerhetshensyn.

### 4. Start databasen

Start Docker Desktop og kjør:

`docker compose up -d`

### 5. Start utviklingsserveren

`npm run dev`

### 6. Åpne prosjektet

- Nettside: http://localhost:3000
- Payload CMS: http://localhost:3000/admin

### 7. Opprett administratorbruker

Ved første oppstart med en tom database vil Payload CMS vise et skjema for å opprette den første brukeren.

Fyll inn e-postadresse, passord og eventuelt navn, og trykk på «Create».

Du får deretter tilgang til adminpanelet og kan opprette innhold.

## Database og innhold

Prosjektet bruker PostgreSQL gjennom Docker.

Databaseinnholdet følger ikke med eksamensleveransen. Ved oppstart med en ny database vil derfor artikler, filmanmeldelser, filmkvelder, brukere og forsideinnhold være tomme.

Collections, felter, relasjoner og forsideblokker er definert i kildekoden.

Nytt innhold kan opprettes gjennom Payload CMS. For å vise innhold på forsiden må ønskede blokker legges til under «Forside» i adminpanelet.

Demonstrasjonsvideoen viser nettsiden og adminpanelet med eksisterende innhold.

## Administrasjon

Payload CMS brukes til å administrere:

- Artikler
- Filmanmeldelser
- Filmkvelder
- Påmeldinger
- Brukere og forfattere
- Forsidens innhold og blokker

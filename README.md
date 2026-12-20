# Filmklubben Rulletekst 🎬

**Filmen er slutt. Samtalen begynner.**

![Forsiden til Filmklubben Rulletekst](docs/screenshots/forside.png)

## Om prosjektet

Filmklubben Rulletekst er en nettside utviklet som et eksamensprosjekt i frontendutvikling høsten 2026.

Nettsiden lar besøkende lese filmartikler, se filmanmeldelser og melde seg på kommende filmkvelder.

Prosjektet kombinerer frontendutvikling, innholdsmodellering, databaseintegrasjon og administrasjon gjennom Payload CMS.

## Teknologier

- Next.js
- React
- TypeScript
- Payload CMS
- PostgreSQL
- Docker
- CSS

## Funksjonalitet

- Dynamisk forside med redigerbare innholdsblokker
- Mulighet for flere filmkveldsbannere på forsiden
- Artikkeloversikt og egne artikkelsider
- Filmanmeldelser med terningkast og faktaboks
- Paginering av artikler og filmanmeldelser
- Automatisk generering av slug
- Bilder i artikkel- og anmeldelsestekster
- Filmkvelder med påmeldingsskjema
- Bekreftelse ved vellykket påmelding
- Validering mot dobbeltpåmelding til samme filmkveld
- Stengt påmelding til tidligere filmkvelder
- Tilgangskontroll for påmeldingsopplysninger
- Forfatterinformasjon med profilbilde og publiseringsdato
- Responsivt design tilpasset mobil og desktop

## Tekniske løsninger

- Gjenbrukbare React-komponenter med TypeScript
- Dynamiske ruter for artikler, filmanmeldelser og filmkvelder
- Collections, globals og relasjoner i Payload CMS
- Fleksibel innholdsmodellering med forsideblokker
- Skjemahåndtering og validering på serveren
- Tilgangskontroll for administrasjon av påmeldinger
- PostgreSQL-database i Docker-container
- Miljøvariabler for databasekonfigurasjon og hemmelige verdier

## Skjermbilder

### Filmanmeldelse

Filmanmeldelser med terningkast, faktaboks og informasjon om filmen.

![Filmanmeldelse med faktaboks](docs/screenshots/filmanmeldelse.png)

### Påmelding til filmkveld

Påmeldingsskjema med validering og tilbakemelding til brukeren.

![Påmeldingsskjema](docs/screenshots/filmkveld.png)

### Responsivt design

Nettsiden er tilpasset både mobil og desktop.

<img src="docs/screenshots/mobil.png" alt="Mobilversjon av forsiden" width="320">

### Payload CMS

Administrasjon av artikler, filmanmeldelser, filmkvelder, brukere, påmeldinger og forsideinnhold.

![Administrasjonspanel i Payload CMS](docs/screenshots/payload-cms.png)

## Slik starter du prosjektet lokalt

### 1. Forutsetninger

Du trenger Node.js, npm og Docker Desktop.

Anbefalt Node-versjon er angitt i `package.json`.

### 2. Installer avhengigheter

Åpne terminalen i prosjektmappen og kjør:

```bash
npm ci
```

### 3. Konfigurer miljøvariabler

Opprett en lokal `.env`-fil:

```bash
cp .env.example .env
```

Fyll inn egne verdier for:

- `PAYLOAD_SECRET`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_DB`

`DATABASE_URL` er allerede konfigurert i eksempelfilen for lokal utvikling.

Den originale `.env`-filen er ikke inkludert av sikkerhetshensyn.

### 4. Start databasen

Start Docker Desktop og kjør:

```bash
docker compose up -d
```

### 5. Start utviklingsserveren

```bash
npm run dev
```

### 6. Åpne prosjektet

- Nettside: http://localhost:3000
- Payload CMS: http://localhost:3000/admin

### 7. Opprett administratorbruker

Ved første oppstart med en tom database vil Payload CMS vise et skjema for å opprette den første brukeren.

Fyll inn e-postadresse, passord og eventuelt navn, og trykk på «Create».

Du får deretter tilgang til adminpanelet og kan opprette innhold.

## Database og innhold

Prosjektet bruker PostgreSQL gjennom Docker.

Eksisterende databaseinnhold er ikke inkludert i repositoriet. Ved oppstart med en ny database vil derfor artikler, filmanmeldelser, filmkvelder, brukere og forsideinnhold være tomme.

Collections, felter, relasjoner og forsideblokker er definert i kildekoden.

Nytt innhold kan opprettes gjennom Payload CMS. For å vise innhold på forsiden må ønskede blokker legges til under «Forside» i adminpanelet.

Skjermbildene ovenfor viser prosjektet med eksempelinnhold.

## Administrasjon

Payload CMS brukes til å administrere:

- Artikler
- Filmanmeldelser
- Filmkvelder
- Påmeldinger
- Brukere og forfattere
- Forsidens innhold og blokker

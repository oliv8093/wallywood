# Wallywood API

RESTful API til webshoppen Wallywood, der sælger filmplakater. Bygget med Node.js, Express, TypeScript, Prisma og SQLite.

## Teknologier

- Node.js og Express (server og routes)
- TypeScript
- Prisma 7 med SQLite (`better-sqlite3`-adapter)
- bcrypt (hashing af passwords)
- JSON Web Tokens (authentication) og brugerroller (authorization)

## Installation

```bash
git clone https://github.com/oliv8093/wallywood.git
cd wallywood
npm install
```

Hvis `npm` blokerer install-scripts for `better-sqlite3` og `bcrypt`, så godkend dem og byg dem:

```bash
npm install-scripts approve better-sqlite3
npm install-scripts approve bcrypt
npm rebuild better-sqlite3 bcrypt
```

## Miljøvariabler

Opret en fil `.env` i projektets rod:

```
DATABASE_URL="file:./wallywood.db"
JWT_SECRET="skriv-en-lang-og-tilfaeldig-hemmelighed"
```

## Database og seeding

```bash
npx prisma generate
npx prisma migrate dev
npm run seed
```

- `prisma generate` laver Prisma Client ud fra `prisma/schema.prisma`.
- `prisma migrate dev` opretter databasen og tabellerne ud fra migrationerne.
- `npm run seed` indlæser JSON-filerne fra `prisma/data` og indsætter dem i databasen. Passwords hashes med bcrypt. Seed kan køres flere gange, da tabellerne ryddes først.

Kontroller data i Prisma Studio:

```bash
npx prisma studio --url "file://./wallywood.db"
```

## Start API'et

```bash
npm run dev
```

Serveren kører på `http://localhost:4000`.

## Testbrugere

| Rolle | Email | Password |
|---|---|---|
| ADMIN | info@webudvikler.dk | password |
| USER | alm@webudvikler.dk | password |

## Endpoints

| Ressource | Adresse |
|---|---|
| Login | `POST /api/auth/login` |
| Brugere | `/api/users` |
| Genrer | `/api/genres` |
| Plakater | `/api/posters` |
| Cartlines | `/api/cartlines` |
| Bedømmelser | `/api/user-ratings` |
| Genre-plakat-koblinger | `/api/genre-poster-rels` |

Alle ressourcer har `GET` (alle), `GET /:id` (én), `POST`, `PUT /:id` og `DELETE /:id`. Koblinger bruger `/:genreId/:posterId`.

## Authentication og authorization

1. Log ind med `POST /api/auth/login` og en body med `email` og `password`. Svaret indeholder et `token`.
2. Send tokenet i headeren `Authorization: Bearer <token>`.
3. `POST`, `PUT` og `DELETE` kræver rollen `ADMIN`. Uden token svarer API'et `401`, og med en anden rolle svarer det `403`.
4. `GET` på cartlines kræver login. `GET` på de øvrige ressourcer er åben.

## Postman-dokumentation

## Postman-dokumentation

Postman-collectionen ligger i `postman/Wallywood.postman_collection.json`. Importér den i Postman (**Import**). Kør **Auth → Login (ADMIN)** først, så gemmes tokenet automatisk, og de øvrige requests kan bruges. Alle requests har en beskrivelse.

## Mappestruktur

```
prisma/
  data/          JSON-filer til seeding
  migrations/    Prisma-migrationer
  schema.prisma  Modeller og relationer
  seed.ts        Seed script
src/
  controllers/   Logik (Prisma-kald)
  routes/        Adresser
  middleware/    authenticate og requireAdmin
  lib/prisma.ts  Prisma Client
  index.ts       Express-app
```
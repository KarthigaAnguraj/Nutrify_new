# Nutrify (Full Stack)

React + Vite frontend and Express + MongoDB backend, integrated.

```
Nutrify/
├── Nutrify-Backend/   Express API  (http://localhost:3000)
└── Nutrify-Frontend/  React app    (http://localhost:5173)
```

## Run it

1. Start MongoDB (local `mongod`, or put your Atlas URL in `Nutrify-Backend/.env` as `MONGO_URI`).
2. From this folder:

```bash
npm run install:all     # installs root + backend + frontend packages (once)
npm run seed            # creates the admin user + 9 sample foods (once)
npm run dev             # starts backend AND frontend together
```

Open http://localhost:5173

Or run them separately: `cd Nutrify-Backend && npm run dev` and `cd Nutrify-Frontend && npm run dev`.

**Admin login (from seed):** `admin@nutrify.com` / `Admin@12345` (change after first login in your own DB).
Normal users: use the Register page.

## API (all under /api)

| Method | Route | Auth |
|---|---|---|
| POST | /api/users/register, /api/users/login | public |
| GET | /api/foods/foods, /api/foods/foods/:name | user |
| POST | /api/foods/addfood | admin |
| POST | /api/tracks/addfoodTrack | user |
| GET | /api/tracks/mytrack/:id, /api/tracks/mytrack/:id/:date (YYYY-MM-DD) | owner/admin |

## Config

`Nutrify-Backend/.env`: `PORT`, `MONGO_URI`, `JWT_SECRET` (change it!), `CLIENT_ORIGIN`.
`Nutrify-Frontend/.env`: `VITE_API_URL=http://localhost:3000`.

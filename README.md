# EasyRent – A Community-Based Item Rental Platform

CSSE4103 Full Stack Web Development project (Fall 2026).

EasyRent lets people list everyday items (cameras, bikes, tools, tents...) for rent, and lets other
people search for them and send rental requests. Owners accept or reject the requests.

**Stack:** React + Redux Toolkit (frontend) · Node.js + Express (REST API) · MongoDB + Mongoose ·
Vitest + React Testing Library · Docker · plain CSS · JavaScript only.

---

## 1. Folder structure

```
EasyRent/
├── backend/                 Express REST API
│   ├── src/
│   │   ├── server.js        starts the server (connects to MongoDB first)
│   │   ├── app.js           Express app: middleware, routes, error handler
│   │   ├── config/db.js     MongoDB connection
│   │   ├── models/          Mongoose schemas: User, Item, Category, RentalRequest
│   │   ├── controllers/     the logic for each route (validation, owner checks, prices)
│   │   ├── routes/          URL -> controller mapping
│   │   ├── middleware/auth.js   login token check (JWT)
│   │   ├── utils/rentalPrice.js date rules + price calculation
│   │   └── seed/seed.js     inserts sample data
│   ├── tests/               backend Vitest tests
│   └── .env.example         example settings (no real secrets)
├── frontend/                React app (Vite)
│   └── src/
│       ├── main.jsx         starts React, Redux Provider, Router
│       ├── App.jsx          list of pages (routes)
│       ├── App.css          all styles
│       ├── api/client.js    the one function that calls the API
│       ├── store/           Redux store + authSlice, itemsSlice, rentalRequestsSlice
│       ├── components/      Navbar, ItemCard, ItemForm, RentalForm, ProtectedRoute
│       ├── pages/           one file per page
│       ├── utils/           price, distance (Haversine), filtering, form validation
│       └── tests/           the frontend tests
├── docs/                    learning guide, prototype plan, report outline
├── Dockerfile               builds frontend + backend into one image
├── docker-compose.yml       runs the app + MongoDB together
└── PROGRESS.md              what is done and what is left
```

---

## 2. Run with Docker (easiest – from a clean checkout)

Requirements: Docker Desktop.

```bash
git clone <your-repo-url> EasyRent
cd EasyRent
docker compose up --build -d          # builds and starts MongoDB + the app
docker compose exec app npm run seed  # adds the sample data
```

Open **http://localhost:5000**. Stop with `docker compose down`
(add `-v` to also delete the database data).

Optional: create a `.env` file next to `docker-compose.yml` containing `JWT_SECRET=some_long_random_text`.

## 3. Run for development (without building Docker images)

Requirements: Node.js 20+ and a MongoDB (the Docker one is fine).

```bash
# 1. Database only
docker compose up -d mongo

# 2. Backend  (terminal 1)
cd backend
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm install
npm run seed
npm run dev                 # API on http://localhost:5000

# 3. Frontend (terminal 2)
cd frontend
npm install
npm run dev                 # website on http://localhost:5173
```

The Vite dev server forwards every `/api/...` call to `http://localhost:5000` (see `frontend/vite.config.js`).

### Sample logins (created by the seed script)

| Email | Password | Notes |
|---|---|---|
| khalid@easyrent.com | password123 | owns camera, drill, tent, ladder |
| yahya@easyrent.com | password123 | owns bike, tables, projector, tripod |
| admin@easyrent.com | password123 | admin (can manage categories through the API) |

## 4. Run the tests

```bash
cd frontend && npm test     # 10 tests (the 4 required ones + extras)
cd backend  && npm test     # 8 tests for the server price/date/validation rules
```

| Required test | File |
|---|---|
| 1. Add-item form rejects missing info | `frontend/src/tests/ItemForm.test.jsx` |
| 2. Rental form rejects invalid date range | `frontend/src/tests/RentalForm.test.jsx` |
| 3. Rental price is correct for valid dates | `frontend/src/tests/RentalForm.test.jsx` |
| 4. Search / category filter shows matching items | `frontend/src/tests/BrowsePage.test.jsx` |

---

## 5. Database collections

Three required (non-user) collections, each seeded with **at least 5 documents**, plus `users` for login.

| Collection | Fields (type) | Seed docs |
|---|---|---|
| **items** | name, description, category, locationName, condition, imageUrl (String) · pricePerDay, latitude, longitude (Number) · isAvailable (Boolean) · createdAt (Date) · ownerId (ObjectId → users) | 8 |
| **categories** | name, description (String) · itemCount (Number) · isActive (Boolean) · createdAt (Date) | 6 |
| **rentalrequests** | itemId, renterId, ownerId (ObjectId) · startDate, endDate, createdAt (Date) · totalPrice (Number) · status (String: pending / accepted / rejected) | 6 |
| users | name, email, passwordHash, role (String) · createdAt (Date) | 3 |

Passwords are hashed with **bcrypt**; plain-text passwords are never stored.

## 6. REST API routes

🔒 = needs `Authorization: Bearer <token>`.  👑 = admin only.

| Method | URL | What it does |
|---|---|---|
| POST | /api/auth/register | create account → returns token |
| POST | /api/auth/login | log in → returns token |
| GET | /api/items | all items (newest first) |
| GET | /api/items/:id | one item (with owner name) |
| GET | /api/items/mine 🔒 | my listings |
| POST | /api/items 🔒 | create item (validated on server) |
| PUT | /api/items/:id 🔒 | edit item (owner only) |
| DELETE | /api/items/:id 🔒 | delete item + its requests (owner only) |
| GET | /api/categories | active categories |
| POST / PUT / DELETE | /api/categories(/:id) 🔒👑 | manage categories |
| POST | /api/rentals 🔒 | request an item `{ itemId, startDate, endDate }` |
| GET | /api/rentals/mine 🔒 | requests I sent |
| GET | /api/rentals/incoming 🔒 | requests for my items |
| PATCH | /api/rentals/:id/status 🔒 | owner accepts / rejects `{ status }` |
| DELETE | /api/rentals/:id 🔒 | renter cancels a pending request |

### Server-side rules for a rental request (`backend/src/controllers/rentalController.js`)
1. The item must exist and be available.
2. You cannot rent your own item.
3. Dates must be valid, the start date cannot be in the past, and start must be before end.
4. Dates must not overlap a rental that is already **accepted**.
5. `totalPrice = days × item.pricePerDay` is calculated **on the server** from the database price.
   Any price sent by the browser is ignored.
6. Only the item owner can accept/reject; overlap is checked again when accepting.

---

## 7. Deployment (public hosting)

Recommended free setup: **MongoDB Atlas** (database) + **Render** (runs our Dockerfile).

1. **MongoDB Atlas**: create a free M0 cluster → *Database Access*: add a user + password →
   *Network Access*: allow `0.0.0.0/0` → *Connect → Drivers*: copy the connection string, add `/easyrent`
   before the `?`, e.g. `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/easyrent?retryWrites=true`.
2. Push this repository to GitHub.
3. **Render** → *New → Web Service* → pick the GitHub repo → Runtime: **Docker**.
   Add environment variables: `MONGO_URI` (the Atlas string), `JWT_SECRET` (long random text).
   Render sets `PORT` automatically.
4. Seed the online database once from your own computer:
   ```bash
   cd backend
   # PowerShell:  $env:MONGO_URI="mongodb+srv://..."; npm run seed
   MONGO_URI="mongodb+srv://..." npm run seed
   ```
5. Open the Render URL (`https://<name>.onrender.com`). It is HTTPS, which the browser needs for the
   Nearby (location) page.

Secrets are only stored in Render / your local `.env` — never in GitHub.

---

## 8. Learning material

- `docs/LEARNING_GUIDE.md` – how React ↔ Express ↔ MongoDB work together, Redux, validation, location, tests.
- `docs/FIGMA_PROTOTYPE_PLAN.md` – the screens and clicks in the prototype.
- **Figma prototype:** https://www.figma.com/design/wTA7zvpTsNUj2uB84i4TAi
- `docs/REPORT_OUTLINE.md` – structure of the 6–10 page report.

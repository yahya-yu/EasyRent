# EasyRent – Learning Guide

Read this before the live coding challenge. Each section says **which file** to open.

---

## 1. The big picture

```
 Browser (React)                         Server (Express)                  Database
 ───────────────                         ────────────────                  ────────
 Page component
   │ dispatch(fetchItems())
   ▼
 Redux thunk (itemsSlice.js)
   │ apiRequest('/items')   ── HTTP GET /api/items ──►  itemRoutes.js
   │                                                     │
   │                                                     ▼
   │                                                 itemController.getItems
   │                                                     │ Item.find()  ──────►  MongoDB "items"
   │                                                     │ ◄──────────── documents
   │ ◄──────────── JSON array of items ─────────────────┘
   ▼
 itemsSlice saves it in state.items.list
   │
   ▼
 useSelector(...) in the page → React re-draws the cards
```

## 2. How React talks to Express  (`frontend/src/api/client.js`)

- Every request goes through **one function**: `apiRequest(path, { method, body, token })`.
- It uses the browser's `fetch`, sends JSON, and adds `Authorization: Bearer <token>` when logged in.
- If the server answers with an error (status 400, 401, 403, 404...), it **throws** the server's
  `message`, e.g. *"The start date cannot be in the past."* That message is shown on the page.
- In development, Vite forwards `/api` to `localhost:5000` (`vite.config.js → server.proxy`).
  In Docker/production, Express serves both the website and `/api`, so no extra setup is needed.

## 3. How Redux Toolkit manages state  (`frontend/src/store/`)

- `store.js` combines three **slices**:
  - `authSlice` – `user`, `token`. Saved in `localStorage` so refreshing keeps you logged in.
  - `itemsSlice` – `list` (all items), `myItems`, `selectedItem`, `categories`, `filters`.
  - `rentalRequestsSlice` – `myRequests`, `incomingRequests`.
- `createAsyncThunk` creates an action that calls the API. Redux automatically fires:
  - `pending` → we set `status = 'loading'`
  - `fulfilled` → we save the data
  - `rejected` → we save `error`
- Pages read data with `useSelector(state => state.items.list)` and change it with `dispatch(...)`.
- `.unwrap()` (e.g. in `AddItemPage.jsx`) waits for the thunk and gives back the result or throws the
  error, so the page can navigate on success or show the message on failure.

## 4. How MongoDB stores the data  (`backend/src/models/`)

- MongoDB stores **documents** (like JSON objects) inside **collections**.
- Mongoose **schemas** describe each document: field names, types, required fields, defaults.
- References: `ownerId: { type: ObjectId, ref: 'User' }`. `.populate('ownerId', 'name')` replaces
  the id with the user's name when reading.
- `Category.itemCount` is kept correct by `refreshCategoryCount()` in `categoryController.js`, which
  runs every time an item is created, edited or deleted.

## 5. Server-side validation and price calculation

- **Items** – `validateItemData()` in `itemController.js` checks every field and returns a list of
  errors. Nothing is saved if there are errors. The owner is always `req.user.id` (from the token),
  never something the browser sends.
- **Owner checks** – `findOwnItem()` returns 403 if you try to edit/delete someone else's item.
- **Login** – `middleware/auth.js`: `requireAuth` reads the token, verifies it with `JWT_SECRET` and
  puts `{ id, name, role }` into `req.user`.
- **Rental requests** – `rentalController.createRentalRequest` runs the rules in order
  (item exists → not your own → available → valid dates → no overlap → calculate price).
- **Price** – `utils/rentalPrice.js`:
  ```js
  days = (endDate - startDate) / one day     // 1 Nov → 4 Nov = 3 days
  totalPrice = days × pricePerDay             // 3 × 8 = 24
  ```
  The frontend has the same formula (`frontend/src/utils/rentalPrice.js`) only to **show a preview**.
- **Overlap** – two ranges overlap when `startA < endB AND startB < endA`. Ending on the same day
  the next rental starts is allowed.

## 6. The location feature  (`NearbyPage.jsx`, `utils/distance.js`, `ItemForm.jsx`)

- `navigator.geolocation.getCurrentPosition(success, error)` asks the browser for the **real** GPS
  position. The browser shows a permission pop-up. It only works on `https://` or `localhost`.
- Error codes: 1 = permission denied, 2 = position unavailable, 3 = timeout → friendly messages.
- **Haversine formula** calculates the distance between two lat/long points on a sphere
  (Earth radius 6371 km). `findNearbyItems()` adds `distanceKm`, keeps items inside the chosen radius,
  and sorts nearest first.
- When adding an item, the owner can press **"Use my current location"** to save real coordinates.
  The text "location name" is just a label – it does **not** create coordinates. Items without
  coordinates simply do not appear on the Nearby page.
- Seed items use real coordinates of places in Muscat/Nizwa (sample data).

## 7. The automated tests  (`frontend/src/tests/`)

- **Vitest** runs the tests, **jsdom** pretends to be a browser, **React Testing Library** renders
  components and lets us find things like a user would (`getByLabelText('Start date')`).
- `ItemForm.test.jsx` – click "Publish item" on an empty form → error messages appear and
  `onSubmit` is **not** called. Filling everything → `onSubmit` is called with the right data.
- `RentalForm.test.jsx` – end before start → error; past start → error; valid dates →
  "3 day(s) × 8.00 OMR = 24.00 OMR".
- `BrowsePage.test.jsx` – uses the real Redux store; `fetch` is replaced by a fake that returns 4
  items. Typing "camera" shows only the 2 camera items; choosing "Tools" shows only the drill.
- `vi.fn()` creates a fake function so we can check if/how it was called.

## 8. Where the required UI controls are

| Control | Where |
|---|---|
| TextBox | item name / location (ItemForm), search (Navbar, Browse, Home) |
| Button | every form, Accept / Reject / Delete / Cancel |
| Dropdown | category (ItemForm, Browse), radius (Nearby) |
| Radio buttons | item condition (ItemForm) |
| Checkbox | "available for rent" (ItemForm), "Available only" filter (Browse) |
| Date-picker | start / end date (RentalForm) |
| Navbar with search | `components/Navbar.jsx` |

## 9. Practice ideas for the live challenge

- Add a new condition "Needs repair" → change `ITEM_CONDITIONS` (backend) and `CONDITIONS` (ItemForm).
- Add a minimum price filter → add `minPrice` to `emptyFilters` and `filterItems.js`.
- Limit rentals to 30 days → add a check in `validateRentalDates()` (backend AND frontend).
- Show the number of items on the Browse page per category → use `category.itemCount`.

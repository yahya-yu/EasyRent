# EasyRent – Progress File

> ## ⭐ CURRENT PLAN (decided 2026-10-16)
> **Right now:** only the **Figma prototype** matters. It is shown to the teacher (Week 5 step).
> Teacher link: https://www.figma.com/proto/wTA7zvpTsNUj2uB84i4TAi?node-id=7-418&starting-point-node-id=7-418&scaling=scale-down
>
> **Later:** the website will be **built again by the student, step by step, by hand, with Claude explaining
> each step**: project setup → Express + MongoDB → Docker → React + Redux → tests → deployment.
> The code already in this folder is only a **reference/example**. Do not treat it as the final project.
> When the rebuild starts, go slowly: one small step at a time, explain every command and file in simple English,
> and let the student type and run things themselves.

## 📍 Where we stopped (2026-10-16)

**Figma prototype – ready to show the teacher**
- File: https://www.figma.com/design/wTA7zvpTsNUj2uB84i4TAi
- Teacher link (phone, opens on Home, fits the screen):
  https://www.figma.com/proto/wTA7zvpTsNUj2uB84i4TAi?node-id=7-418&starting-point-node-id=7-418&scaling=scale-down
- Same links with the file name at the end (also work):
  https://www.figma.com/design/wTA7zvpTsNUj2uB84i4TAi/EasyRent-Prototype and
  https://www.figma.com/proto/wTA7zvpTsNUj2uB84i4TAi/EasyRent-Prototype?node-id=7-418&starting-point-node-id=7-418&scaling=scale-down
  ("...TAi" in the link is just Figma's random file ID, not "AI".)
- Pages: **"iPhone (402 × 874)"** (first page, main one) and **"Desktop (1440 wide)"**.
- 11 screens: Home, Browse, Item Details, Add Item, Edit Item, My Listings, Rental Requests, Login, Register,
  Nearby, About. No cover page. Flow starts on "1 · Home".
- Kept **low detail on purpose** (brief only asks for "main screens and user flows"; the final UI is checked
  against it):
  - Only **one item (Canon EOS 250D Camera)** appears everywhere: one card on Home / Browse / Nearby,
    one row in My Listings, one incoming + one sent request, Edit screen shows the camera.
  - No footers, no exact location numbers, About screen shows only the 2 team cards.
- Logged-in user in the prototype: **Yahya**; the other user: **Khalid**.
- About screen: **2 students** ("Student Name" placeholders). Roles: Backend + Docker/deployment, and
  Frontend + testing + Figma. No AI section in Figma (the AI line is on the website and told to the teacher).
- Link check done: 0 broken links, all screens reachable.
- Small known issues (fix by hand in Figma if wanted):
  - Edit screen "Condition" has **Good** selected, Details says **Like New** → click "Like New".
  - Desktop "4 · Add Item": the grey "No GPS location..." text runs past the form edge.
  - Text font is Inter (Arial isn't available inside Figma).

**Still to decide / do next time**
1. Real names for the 2 team cards (are they Yahya and Khalid?) → update Figma + website About page.
2. Start rebuilding the website step by step (see CURRENT PLAN above).
3. Later: GitHub, deployment, report.

**Website reference code (in this folder) – state when we stopped**
- Works locally with Docker: `docker compose up -d --build` → http://localhost:5000 (phone: http://192.168.100.118:5000 on the same Wi-Fi).
- 10 frontend + 8 backend tests pass. Phone-friendly CSS added.
- About page on the website: 2 students, "Technologies we used", "AI tools used (Claude and ChatGPT)".

> Open this file first when you come back. It says what is finished, what was checked,
> and exactly what is left. Update it whenever you finish something.

**Last updated:** 2026-10-16
**Location:** `C:\Users\AMT\Desktop\EasyRent`
**Git:** local repository, branch `main` (not pushed to GitHub yet)

---

## Quick start (to continue working)

```powershell
# Start Docker Desktop first, then in the EasyRent folder:
docker compose up -d --build           # app + database  -> http://localhost:5000
docker compose exec app npm run seed   # reset sample data (only if needed)

# Or development mode (live reload):
docker compose up -d mongo
cd backend;  npm run dev               # terminal 1 -> API on :5000
cd frontend; npm run dev               # terminal 2 -> website on http://localhost:5173
```
Logins: `khalid@easyrent.com` / `yahya@easyrent.com` / `admin@easyrent.com`, password `password123`.

> If you use dev mode, stop the Docker `app` container first (`docker compose stop app`),
> because both use port 5000.

---

## Stage status

| Stage | Task | Status | Notes |
|---|---|---|---|
| 1 | Project structure + plan | ✅ Done | `backend/`, `frontend/`, `docs/` |
| 2 | Figma prototype plan + basic React UI | ✅ Done | React UI + Figma prototype: https://www.figma.com/design/wTA7zvpTsNUj2uB84i4TAi |
| 3 | Redux Toolkit + connect to API | ✅ Done | 3 slices with async thunks + loading/error |
| 4 | Express backend, schemas, CRUD | ✅ Done | items, categories, rental requests |
| 5 | Auth, rentals, validation, prices | ✅ Done | bcrypt + JWT; all rules checked live (see below) |
| 6 | Real location | ✅ Done | Geolocation API + Haversine on Nearby page; "Use my current location" on Add/Edit |
| 7 | Frontend tests | ✅ Done | 10 frontend tests pass (4 required + 6 extra); 8 backend tests pass |
| 8 | Seed data | ✅ Done | items 8, categories 6, rentalrequests 6, users 3 |
| 9 | Docker + deployment | 🟡 Half | Docker works locally. **Public deployment not done yet** (needs your Atlas + Render accounts) |
| 10 | README, About page, report outline | 🟡 Half | Written. **Team names on About page are placeholders**; report itself not written |

---

## Final acceptance checklist

- [x] React, Node.js, Express, MongoDB, Redux Toolkit are used
- [x] All six UI control types + navbar search (table in `docs/LEARNING_GUIDE.md` §8)
- [x] 3 non-user collections: items, categories, rentalrequests
- [x] Each has ≥ 5 documents (8 / 6 / 6) – verified by seed output
- [x] Text, number, Boolean and date types used in each collection
- [x] CRUD works (create/read/update/delete items; create/read/update/delete rental requests; categories CRUD for admin)
- [x] Server-side validation + business logic (tested live with real API calls on 2026-10-16)
- [x] Rental price calculated correctly on the server (browser sent totalPrice=1 → server saved 24)
- [x] Real location data retrieved and used
- [x] ≥ 4 meaningful frontend tests pass
- [x] Containerized with Docker (`docker compose up --build` tested, site + API + seed work)
- [ ] **Deployed and publicly accessible** → follow README §7 (MongoDB Atlas + Render)
- [x] Prototype matches UI → Figma file with all 11 screens + 47 click links: https://www.figma.com/design/wTA7zvpTsNUj2uB84i4TAi
  - Small fix to do by hand: on "4 · Add Item" the grey "No GPS location..." text runs past the form edge
    (click it in Figma and shorten the text, or drag its width smaller)
  - Figma uses the Inter font (Arial is not available inside Figma); the website uses Arial
- [ ] **GitHub history** → local commits exist; create a GitHub repo and push (keep committing as you work)
- [ ] **About page complete** → put real names / IDs / roles in `frontend/src/pages/AboutPage.jsx`
- [ ] **Report** → write it using `docs/REPORT_OUTLINE.md`

### Server rules verified live (2026-10-16)
- Wrong password → "Wrong email or password."
- End date before start → rejected
- Start date in the past → rejected
- Dates overlapping an accepted rental → rejected
- Renting your own item → rejected
- Non-owner accepting a request → 403
- Non-owner editing an item → 403
- Empty item → 400 with list of 6 errors

---

## Not checked yet
- Clicking through every page in a real browser (the code compiles, tests pass, the site loads and the API
  works, but each page has not been clicked through by hand yet). Do this next and note any problems here.

## Next steps (in order)
1. Click through every page at http://localhost:5000 and note any problems here.
2. Put real team names in `AboutPage.jsx`.
3. Create GitHub repo → `git remote add origin <url>` → `git push -u origin main`.
4. Deploy (README §7), then put the public URL here: `URL: ____________`
5. ~~Make the Figma prototype~~ done: https://www.figma.com/design/wTA7zvpTsNUj2uB84i4TAi
6. Write the report.

## Log
- **2026-10-16** – Built the whole project: backend, frontend, tests, seed, Docker, docs. 3 commits + docs commit.
- **2026-10-16** – Replaced random sample pictures (tent showed a mountain) with real matching photos from
  Wikimedia Commons, stored in `frontend/public/images/`. Credits in `docs/IMAGE_CREDITS.md`. Ladder renamed
  "Aluminium Step Ladder" to match its photo. All 8 images checked: load with status 200.
- **2026-10-16** – Built the clickable Figma prototype: 11 screens, shared components (navbar, buttons, inputs,
  item card), real photos, 47 click links, starts at "1 · Home". (Note: the Figma account is on the free
  Starter plan, which may limit how many Claude-to-Figma edits are allowed per month. So far edits kept working.)
- **2026-10-16** – Sample users renamed to **Yahya** (yahya@easyrent.com) and **Khalid** (khalid@easyrent.com),
  in the website and in Figma.
- **2026-10-16** – Added an "iPhone (402 × 874)" page in Figma: 11 phone screens with status bar, fixed navbar,
  scrolling, 47 links. Made the real website phone-friendly to match it (CSS in `App.css` under "Phones";
  tables turn into cards using `data-label`). Open on a phone on the same Wi-Fi: `http://<PC IP>:5000`
  (today the PC IP was 192.168.100.118). The Nearby page needs HTTPS on a phone, so it will only work there
  after the site is deployed.
- **2026-10-16** – About page simplified: Team (name + role), "Technologies we used" (plain list, no links),
  and a short "AI tools used" sentence. Figma About screens use the **future tense** ("Technologies we will
  use", "We will use AI...") because the prototype is the plan made before building. AI use is also declared
  to the teacher in person and in the report (section 12 of `docs/REPORT_OUTLINE.md`).
- **2026-10-16** – Figma is presented to the teacher as a **design plan** (the website may change later).
  Added a "0 · Prototype cover" screen on both pages ("PROTOTYPE · DESIGN PLAN" + Start button); the flow now
  starts there. Link check on both pages: 0 broken links, all 11 screens reachable.
  Later simplified on purpose (the brief only asks for "main screens and user flows", and the final UI is
  checked against the prototype): cover shows only "PROTOTYPE / EasyRent / Start", About shows only the team,
  footers and exact Nearby location text removed. The website keeps its full About page.
  Cover screen later removed at the owner's request; the flow starts on "1 · Home" again.
  Teacher link (phone): https://www.figma.com/proto/wTA7zvpTsNUj2uB84i4TAi?node-id=7-418&starting-point-node-id=7-418&scaling=scale-down
- **2026-10-16** – Figma: About has 2 students (not 3); AI tools named "Claude and ChatGPT" on the website.
  Figma reduced to **only the camera item** on every screen (other 7 items removed from cards, listings,
  requests; Edit screen shows the camera). Plan recorded: show prototype now, rebuild website step by step later.

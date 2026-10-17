# Project Report Outline (6–10 pages, excluding cover page and references)

**Cover page** – EasyRent – A Community-Based Item Rental Platform · CSSE4103 Full Stack Web Development ·
Fall 2026 · team names + IDs · instructor · date.

| # | Section | What to write | ~Pages |
|---|---|---|---|
| 1 | Problem statement | People need items for a short time but don't want to buy them. | 0.5 |
| 2 | Objectives | List, search, request and manage rentals; real location; server-side rules. | 0.5 |
| 3 | Scope | In scope: the 10 pages. Out of scope: payments, chat, notifications, AI recommendations. | 0.5 |
| 4 | Use cases | Actors: Visitor, Renter, Owner (no admin: categories are fixed). Use-case diagram + 5–6 short use cases (Register, Add item, Search, Request rental, Accept/Reject, Find nearby). | 1.5 |
| 5 | System architecture | Diagram: React + Redux → REST API (Express) → MongoDB; Docker container; Render + Atlas. | 1 |
| 6 | Database design | The 3 collections + users, fields and types (copy table from README), ER diagram with references. | 1 |
| 7 | Implementation notes | Redux slices, API routes table, validation rules, price formula, overlap check, Geolocation + Haversine, password hashing, JWT. Short code snippets. | 2 |
| 8 | UI and prototype | Screenshots of main pages next to Figma frames. Prototype link. | 1 |
| 9 | Testing summary | Table of the 4 required tests + extras, screenshot of `npm test` passing. | 0.5 |
| 10 | Docker & deployment | Dockerfile/compose explanation, deployed URL, environment variables. | 0.5 |
| 11 | Links | GitHub repository, Figma prototype, deployed website. | – |
| 12 | Individual AI-usage declarations | Each student, in their own words, honestly: which AI tools, for what, what they changed/checked themselves. | 0.5 |
| – | References | Docs listed on the About page (React, Redux Toolkit, Express, Mongoose, MDN Geolocation, Haversine, Vitest, RTL, Docker). | – |

### Diagrams to draw (draw.io / Figma / FigJam)
1. Use-case diagram
2. Architecture diagram (browser → Express → MongoDB, inside Docker)
3. ER / collection diagram: users 1—* items, items 1—* rentalrequests, users 1—* rentalrequests (renter & owner), categories 1—* items (by name)
4. Optional: sequence diagram for "Request rental" (React → Redux thunk → POST /api/rentals → validation → MongoDB → response)

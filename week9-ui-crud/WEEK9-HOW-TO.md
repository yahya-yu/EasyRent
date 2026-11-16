# Week 9 – Progress check: UI/UX + initial CRUD screens

## How to start it
1. Open this folder in VS Code (`Desktop\EasyRent\week9-ui-crud`).
2. Open a terminal (Ctrl + `) and type:
   ```
   npm install      (only the first time)
   npm run dev
   ```
3. Open http://localhost:5173 in the browser.

Tip: before class, go to **About → "Reset sample data"** so everything is fresh.

## What to show the teacher (about 5 minutes)

| # | Show this | Say this |
|---|---|---|
| 1 | Home page | "This is our design from the Figma prototype: purple Soft & Friendly style, side menu, Nunito font." |
| 2 | Browse: type "camera", pick a category, tick "Available only" | "**READ** – the list of items, with search and filters." |
| 3 | Add Item: click Publish with an empty form → errors. Fill it in → Publish | "**CREATE** – the form checks the data first. It uses text box, text area, dropdown, number box, radio buttons and checkbox." |
| 4 | My Listings → Edit → change the price → Save | "**UPDATE** – same form, filled with the item's data." |
| 5 | My Listings → Delete | "**DELETE** – it asks first, then removes the item." |
| 6 | Open the camera (owned by Khalid) → choose dates → see the price → Send request | "The price is days × price per day." |
| 7 | Rental Requests → Accept / Reject / Cancel | "CRUD for rental requests too." |
| 8 | Make the window small (or open it on your phone) | "It works on phones too, like the iPhone screens in Figma." |

## If the teacher asks...
- **Where is the data saved?** In React state (`useState` in `App.jsx`) and the browser's localStorage,
  so it stays after a refresh. **Week 11:** we move it to Redux Toolkit + Express + MongoDB.
- **Where is the CRUD code?** `src/App.jsx`: `addItem`, `updateItem`, `deleteItem`, `addRequest`,
  `changeRequestStatus`, `cancelRequest`.
- **Login?** Only the screens and form checks for now. Real login (bcrypt + JWT) comes with the backend.
- **Nearby?** Screen is ready; real location comes in Week 13 (LBS).

## Files
| File | What it is |
|---|---|
| `src/App.jsx` | All the data + CRUD functions + the list of pages |
| `src/App.css` | All the styles (colours from Figma at the top) |
| `src/components/Sidebar.jsx` | Side menu |
| `src/components/ItemForm.jsx` | Add/Edit form + its checks |
| `src/components/ItemCard.jsx` | One item card |
| `src/pages/` | One file per screen (11 screens, same as Figma) |
| `src/data/sampleData.js` | Starting items and requests |

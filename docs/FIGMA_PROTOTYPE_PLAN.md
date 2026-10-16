# Figma Prototype Plan

The course needs a clickable prototype (Figma or similar). Build these frames at **1440 × 900**
(desktop). Use the same colors as `frontend/src/App.css` so the prototype matches the website.

## Style
| Token | Value |
|---|---|
| Primary (navbar, buttons) | `#1F7A6D` |
| Primary dark (hover) | `#165C52` |
| Price text | `#B8741A` |
| Danger (delete/reject) | `#C0392B` |
| Background | `#F6F7F5` |
| Cards / forms | `#FFFFFF`, border `#DDDDDD`, radius 8 |
| Font | Arial, 16px body, 40px page title on Home |

## Shared component: Navbar
`EasyRent` logo · Browse · Nearby · Add Item · My Listings · Requests · About · [search box][Search] · Login / Register

## Frames and click links
| # | Frame | Content | Clicks |
|---|---|---|---|
| 1 | Home | hero title, intro, big search bar, "Recently added" grid of 6 cards | card → 3, Search → 2 |
| 2 | Browse | filter bar (search, category dropdown, max price, location, Available only checkbox, Clear), item grid | card → 3 |
| 3 | Item Details | image, name, price, description, info table, right side: Request to rent form (2 date-pickers, price preview, Send request) | Send → 7 |
| 4 | Add Item | form: name, description, category dropdown, price, condition radios, available checkbox, location + "Use my current location", image URL, Publish | Publish → 6 |
| 5 | Edit Item | same as 4, filled in, "Save changes" | Save → 6 |
| 6 | My Listings | table: item, category, price, available, Edit / Delete | Edit → 5 |
| 7 | Rental Requests | two tables: "Requests for my items" (Accept/Reject), "Requests I sent" (Cancel) | – |
| 8 | Login | email, password, Login button, link to Register | Login → 1 |
| 9 | Register | name, email, password, Register | Register → 1 |
| 10 | Nearby | "Find items near me" button, radius dropdown, cards with "2.3 km away" | card → 3 |
| 11 | About | team cards, references list (the website also shows "AI tools used"; the prototype leaves it out) | – |

## Steps in Figma
1. Create a file "EasyRent Prototype". Add the colors above as styles.
2. Build the Navbar and Item Card as **components** so all frames reuse them.
3. Make each frame from the table. Copy the text from the running website so they match.
4. *Prototype* tab: connect buttons/cards to the frames in the "Clicks" column.
5. Share → "Anyone with the link can view" → paste the link into the report and README.

Tip: run the site (`docker compose up`) and take screenshots of each page to trace in Figma —
then the prototype and the real UI will match (checklist item).

# Week 9 – Progress check: UI/UX + initial CRUD screens

Written in the same style as the teacher's book-app:
Bootstrap + reactstrap, Formik + Yup, Redux Toolkit (slice + store), folders `comps/`, `slice/`, `store/`.

## How to start it
1. Open this folder in VS Code.
2. Terminal (Ctrl + `):  `npm run dev`   (first time only: `npm install` before it)
3. Open http://localhost:5173

## What to show (5 minutes)
| # | Show | Say |
|---|---|---|
| 1 | Home | "Same design as our Figma prototype, built with Bootstrap and reactstrap." |
| 2 | Browse: search "camera", pick a category | "READ – items come from the Redux store with useSelector." |
| 3 | Add Item: click Publish empty → red errors, then fill in → Publish (opens the new item) | "CREATE – Formik + Yup check the form, then dispatch(addItem)." |
| 4 | Open one of Yahya’s items (e.g. Mountain Bike) → Edit → change price → Save | "UPDATE – dispatch(updateItem)." |
| 5 | Same item → Delete (goes back to Browse, item is gone) | "DELETE – dispatch(deleteItem)." |
| 6 | Login with yahya@gmail.com / yahya954 (wrong password → error) | "Form checks with Formik + Yup." |
| 7 | Nearby, My Listings, Rental Requests, Register | "These screens come in the next weeks." |

## Where things are
| File | Like in book-app |
|---|---|
| `src/slice/itemSlice.jsx` – addItem, updateItem, deleteItem | `bookSlice.jsx` |
| `src/store/store.jsx` – myStore | `store.jsx` |
| `src/comps/ItemForm.jsx` + `AddItem.jsx` – Formik form | `AddBook.jsx` |
| `src/main.jsx` – StrictMode + Provider | `main.jsx` |
| `src/App.jsx` – layout + pages (React Router) | `App.jsx` |
| `src/App.css` – purple colours from Figma | – |
| `src/data/sampleData.jsx` – starting items | – |

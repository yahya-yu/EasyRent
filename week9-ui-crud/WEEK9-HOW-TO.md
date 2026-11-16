# Week 9 – How to present (UI/UX + initial CRUD screens)

About **5 minutes** per group. Keep it short and click while you talk.

## Before class
1. Open the `week9-ui-crud` folder in VS Code → terminal (Ctrl + `) → `npm run dev`
   (first time on a new computer: `npm install` first)
2. Open **http://localhost:5173**
3. **Refresh the page once** so all the sample items are back.
4. Open your **Figma prototype** in another tab, in case the teacher wants to compare.

## The presentation

**1. Start (30 sec) – Home page**
> "Our project is **EasyRent**, a website where people rent everyday items like cameras, bikes and tools
> from each other. This week we built the **screens** and the **CRUD for items**. We used **React,
> Redux Toolkit, reactstrap, Formik and Yup**, like in class. The design follows our Figma prototype."

**2. Show the pages (30 sec)**
Click quickly in the side menu: Home → Browse → Nearby → Add Item → My Listings → Rental Requests → About.
> "These are all 11 screens from our prototype."

**3. READ (30 sec) – Browse**
Type **camera** in the search box, then pick a category. Open one item to show the details page.
> "This is **Read**. The items come from the **Redux store** using `useSelector`, and the search filters them."

**4. CREATE (1 min) – Add Item**
- Click **Publish Item** with the form empty → red errors appear.
> "We check the form with **Formik and Yup**, so empty fields show an error."
- Fill it in (e.g. name *Drone*, any description, category *Electronics*, price *10*, location *Muscat*) → **Publish Item**.
> "This is **Create**. It sends `dispatch(addItem)` to Redux, and the new item is in My Listings."

**5. UPDATE (45 sec) – My Listings**
Click **Edit** on the new item → change price to *12* → **Save Changes**.
> "This is **Update**: the same form, filled with the item's data, using `dispatch(updateItem)`."

**6. DELETE (30 sec) – My Listings**
Click **Delete** on the item.
> "This is **Delete**, using `dispatch(deleteItem)`."

**7. Login (30 sec)**
Type a wrong password first → error. Then log in: **yahya@gmail.com** / **yahya954**.
> "Login checks the form. Real login with the database comes later."

**8. End (20 sec)**
> "Rental Requests and Nearby are designed but not working yet. **Week 11** we add the backend with
> Express and MongoDB, and **Week 13** the location. Thank you."

## If the teacher asks...
| Question | Answer |
|---|---|
| Where is the CRUD code? | `src/slice/itemSlice.jsx` – `addItem`, `updateItem`, `deleteItem` |
| Where is the store? | `src/store/store.jsx` – `myStore` |
| Where is the form check? | `src/comps/ItemForm.jsx` – Formik + Yup `validationSchema` |
| Where does the data come from? | `src/data/sampleData.jsx` (sample data). From Week 11 it comes from MongoDB. |
| Why does the data reset when I refresh? | There is no database yet – that is the Week 11 step. |

## Files (same style as the teacher's book-app)
| File | Like in book-app |
|---|---|
| `src/slice/itemSlice.jsx` – addItem, updateItem, deleteItem | `bookSlice.jsx` |
| `src/store/store.jsx` – myStore | `store.jsx` |
| `src/comps/ItemForm.jsx` + `AddItem.jsx` – Formik form | `AddBook.jsx` |
| `src/comps/MyListings.jsx` – table + Edit/Delete | `ViewBook.jsx` |
| `src/main.jsx` – StrictMode + Provider | `main.jsx` |
| `src/App.jsx` – layout + pages (React Router) | `App.jsx` |
| `src/App.css` – purple colours from Figma | – |
| `src/data/sampleData.jsx` – starting items | – |

## Tips
- Practise it once or twice before class.
- Don't refresh the page during the demo, or the item you added disappears.

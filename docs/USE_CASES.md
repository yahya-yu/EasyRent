# EasyRent – Use Cases

Diagram: `docs/use-case-diagram.png`. Editable in draw.io: `docs/use-case-diagram.drawio` (open at https://app.diagrams.net).

## Actors

| Actor | Who it is |
|---|---|
| **Visitor** | Anyone who opens the website without logging in. |
| **Renter** | A logged-in user who wants to borrow an item. |
| **Owner** | A logged-in user who lists their own items for rent. (One person can be both Renter and Owner.) |

There is no Admin: categories are fixed and added by the seed script.

## Use case list

| ID | Use case | Actor | Page where you do it |
|---|---|---|---|
| UC1 | Register | Visitor | Register |
| UC2 | Log in | Visitor | Login |
| UC3 | Browse & search items | Visitor | Browse (and search box in the menu) |
| UC4 | View item details | Visitor | Item Details |
| UC5 | Find nearby items | Visitor | Nearby |
| UC6 | View / cancel my requests | Renter | Rental Requests → "Requests I sent" (Cancel button) |
| UC7 | Request a rental (includes *Calculate rental price* and *Check dates are free*) | Renter | Item Details → rental form |
| UC8 | Add an item | Owner | Add Item |
| UC9 | Edit / delete my item | Owner | Edit Item, and Delete button in My Listings |
| UC10 | View my listings | Owner | My Listings |
| UC11 | Accept / reject a request | Owner | Rental Requests → "Requests for my items" |

Every use case has a page. Nothing works only "behind the scenes".

## Main use cases in detail

### UC1 – Register
- **Actor:** Visitor
- **Steps:** 1. Opens the Register page. 2. Types name, email and password. 3. Clicks Register.
- **Result:** A new account is created and the user is logged in.
- **If something is wrong:** The email is already used, or a field is empty → an error message is shown.

### UC3 – Browse & search items
- **Actor:** Visitor (or any logged-in user)
- **Steps:** 1. Opens Browse. 2. Types a word and/or picks a category. 3. Clicks Search.
- **Result:** Only the matching items are shown as cards.

### UC5 – Find nearby items
- **Actor:** Visitor
- **Steps:** 1. Opens Nearby. 2. Allows the browser to use their location.
- **Result:** Items are shown sorted by distance (km), calculated with the Haversine formula.
- **If something is wrong:** Location is blocked → a message asks the user to allow it.

### UC7 – Request a rental
- **Actor:** Renter
- **Before:** The renter is logged in and is looking at an item that is not their own.
- **Steps:** 1. Picks a start date and an end date. 2. Clicks Request.
- **What the server does:**
  - *Check dates are free:* the dates must not overlap an already accepted rental.
  - *Calculate rental price:* number of days × price per day. The browser's price is never trusted.
- **Result:** A request with status **pending** is saved.
- **If something is wrong:** Own item, item not available, end date before start date, start date in the past,
  or dates already booked → the request is refused with a clear message.

### UC8 – Add an item
- **Actor:** Owner
- **Steps:** 1. Opens Add Item. 2. Fills in name, description, category, price per day, condition, picture and
  location ("Use my current location" can fill it in). 3. Clicks Save.
- **Result:** The item appears in Browse and in My Listings.
- **If something is wrong:** Missing or wrong fields → the server returns a list of errors.

### UC11 – Accept / reject a request
- **Actor:** Owner
- **Steps:** 1. Opens Rental Requests. 2. Clicks Accept or Reject on a pending request.
- **Result:** The status changes to **accepted** or **rejected**; the renter sees it in their requests.
- **Rules:** Only the item's owner can do this, only pending requests can change, and two accepted rentals
  cannot overlap.

### UC6 – View / cancel my requests
- **Actor:** Renter
- **Steps:** 1. Opens Rental Requests (Sent). 2. Clicks Cancel on a pending request.
- **Result:** The request is deleted.
- **Rules:** You can only cancel your own requests, and only while they are still pending.

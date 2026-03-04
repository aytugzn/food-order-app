## Food Order App

### About The Project

A project I built to reinforce React concepts such as form handling,
state management with useReducer, and communicating with a REST API.
Users can manage their cart, increase or decrease quantity of items
and place orders through a checkout form.

Built as part of the course "React - The Complete Guide (incl. Next.js, Redux)"
by Maximilian Schwarzmüller on Udemy. The backend boilerplate was provided
by the instructor, all frontend implementation is my own work.

---

### Built With

- React
- Vite
- Node.js
- Express.js

---

### Technical Decisions

**useActionState over useState for form handling**
Instead of managing form state manually with useState, I used useActionState
to handle form submission, pending state and error feedback in a cleaner way.
It also made it easier to preserve input values after a failed submission.

**Context API — Not Used Intentionally**
I considered using Context API for sharing cart state but decided against it.
Direct prop drilling never exceeded one level, and where deeper passing was
needed, I used the children pattern instead, which kept components clean
without requiring Context. Using Context would have been over-engineering
for this scale of project.

**memo — Only for MealList**
I only used memo for MealList because it is the most expensive component to
re-render (renders all meal cards). The meal data fetched from the API never
changes after the initial fetch, so memo actually prevents unnecessary re-renders here.
Header re-renders on every cart change but that is expected behavior since
it displays the cart item count, so memo would have no benefit there.

**Validation — Intentionally Simple**
I kept validation simple and centralized in a single error block instead of
field-based validation. Since valid input values are preserved after a failed
submission, the user can still see what needs to be corrected without losing
their progress. Postal code format validation was also skipped since formats
differ by country.

**useFetch — Custom Hook**
I built a reusable useFetch hook to handle loading and error states.
Even though it is only used once in this project, it was a deliberate
practice decision to reinforce custom hook patterns.

**HTTP Layer Separation**
API calls are centralized in util/http.js instead of being scattered
across components. This keeps components clean and makes the data
fetching logic reusable.

**modalType — Single State for Modal Flow**
Instead of using multiple boolean states for each modal
(isCartOpen, isCheckoutOpen etc.), I managed the entire
modal flow with a single modalType state. This keeps the
state management clean and makes transitions between
Cart, Checkout and Status screens straightforward.

---

### What I Learned

The most challenging part was figuring out the exact data structure
the backend expected for order submissions. Working with an undocumented
codebase and reading the source to understand the expected request body
was a good exercise in adapting to existing code.

---

### How To Run

**Prerequisites**

- Node.js installed

**Installation**

1. Clone the repository

```bash
git clone https://github.com/aytugzn/food-order-app.git
```

2. Install frontend dependencies

```bash
cd food-order-app
npm install
```

3. Install backend dependencies

```bash
cd backend
npm install
```

**Running The App**

4. Start the backend

```bash
cd backend
npm start
```

5. Start the frontend (from root directory)

```bash
cd ..
npm run dev
```

6. Open your browser and go to `http://localhost:5173`

---

### Known Issues / Future Improvements

**Weak email validation**
Email validation only checks for the "@" character. A more robust
solution would use a regex pattern or a validation library.

**No field-based validation**
Validation errors are displayed in a single block instead of next to
each input field. Since valid input values are preserved after a failed
submission, the user can still see what needs to be corrected without
losing their progress. Field-based validation was intentionally skipped
to keep the Checkout component concise, as this is a reinforcement project.

---

### Live Demo

- Frontend: [food-order-app.vercel.app](https://food-order-app-ashen-five.vercel.app/)
- Backend: [food-order-backend.onrender.com](https://food-order-app-et0w.onrender.com/)

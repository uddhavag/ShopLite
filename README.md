#  Shop Lite – Modern E-Commerce UI (React + Vite)

A clean, minimalistic, fully responsive **React Storefront** built using **React + Vite**, featuring product listings, category filters, a cart system, and a complete checkout flow.
The UI is completely custom—rounded elements, modern layouts, smooth hover states, consistent spacing, and mobile-first design.

---

##  Features

###  Shopping Experience

* Browse products fetched dynamically.
* Filter by category.
* Full-text search across product titles.
* Beautiful responsive **product card grid** (4-column desktop, 1-column mobile).
* Entire product card is clickable (no ugly link underline).
* Long titles are automatically truncated with ellipsis (…) for clean UI.

###  Cart System

* Add/remove items with Redux-powered cart state.
* Quantity selector with:

  * **Plus (+)** button
  * **Minus (–)** button
  * **Auto-switch to trash icon** when quantity = 1
* Live subtotal & total calculation.
* Modern **rounded pill-style quantity control** (inspired by Nike/Apple carts).
* Fully responsive styling.

### Checkout Flow

* Shipping form with validation.
* Real-time error handling.
* Summary card with live quantity controls.
* Successfully placing an order clears the cart.
* Clean success screen with SVG tick animation (not emojis).

###  UI / UX Design

* Global design consistency:

  * Rounded buttons
  * Rounded search bar
  * Smooth shadows
  * Clean spacing & alignment
* Fully responsive:

  * Product grid collapses gracefully
  * Navbar adjusts layout
  * Checkout and cart use adaptive grids
* No visual noise, minimalistic modern look.

---

##  Tech Stack

| Technology        | Purpose                                 |
| ----------------- | --------------------------------------- |
| **React**         | UI components & state                   |
| **Vite**          | Dev server & bundler                    |
| **Redux Toolkit** | Global cart & product state             |
| **React Router**  | Navigation                              |
| **FakeStore API** | Product data                            |
| **CSS (custom)**  | Fully custom theme (no frameworks)      |
| **React Icons**   | Icons (cart, plus, minus, delete, star) |

---

## 📁 Folder Structure

```
src/
│── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── QuantitySelector.jsx
│   ├── Loader.jsx
│
│── pages/
│   ├── Home.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── OrderSuccess.jsx
│
│── store/
│   ├── cartSlice.js
│   ├── productSlice.js
│   ├── store.js
│
│── utils/
│   ├── formatPrice.js
│
│── App.css      ← global UI theme
│── ProductCard.css
│── Navbar.css
│── main.jsx
│── App.jsx
```

Everything is modular, clean, and easy to extend.

---

##  Installation

Clone the repository:

```bash
git clone https://github.com/uddhavag/ShopLite.git
cd ShopLite
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

##  API Used

This project uses the **FakeStore API** for sample products:

```
https://fakestoreapi.com/products
```

You can replace this with a real e-commerce backend anytime.

---

##  Responsive Design

This project is optimized for:

* Desktop (1440px)
* Laptop (1024px)
* Tablet (768px)
* Mobile (480px)

Product grid automatically changes from:

```
4 → 3 → 2 → 1 columns
```

depending on screen size.

---

##  Future Improvements 

You can mention these on GitHub as roadmap ideas:

* Add authentication (login/signup)
* Add wishlist / favourites
* Add Stripe payment integration
* Add pagination or infinite scroll
* Add dark mode
* Add backend (Node/Express)

---

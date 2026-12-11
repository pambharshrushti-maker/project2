# Shoprom – E-commerce Website

## 1. Project Overview

**Shoprom** is a React-based e-commerce storefront project. It is being developed to provide customers with an online shopping experience where they can browse products, explore collections, view sale items, use a wishlist and cart, and access account and store-information pages.

The frontend is being developed with React and Vite. The intended full-stack setup also includes Node.js, Express, MongoDB, and Mongoose. Backend features should be marked complete only after the API and database are implemented and tested.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | Builds reusable user-interface components |
| JavaScript | Application logic |
| Vite | Frontend development server and build tool |
| React Router DOM | Client-side page navigation, if configured |
| CSS | Website styling and responsive layouts |
| Node.js | JavaScript runtime for the backend |
| Express.js | Backend API framework |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| Postman | Testing backend API endpoints |

## 3. Actual Frontend Folder Structure

This tree is based on the VS Code screenshots supplied for the project:

```text
shoprom/
└── src/
    ├── assets/
    │   ├── .gitkeep
    │   ├── ProductCard.jsx
    │   ├── ProductCarousel.jsx
    │   ├── shopData.js
    │   ├── StoreContext.jsx
    │   ├── StoreModals.jsx
    │   └── styles.css
    ├── components/
    │   ├── Brand.jsx
    │   ├── Category.jsx
    │   ├── Dealstoday.jsx
    │   ├── Footer.jsx
    │   ├── Gift.jsx
    │   ├── Header.jsx
    │   ├── Herosection.jsx
    │   ├── Mostview.jsx
    │   └── Seller.jsx
    ├── pages/
    │   ├── About.jsx
    │   ├── Account.jsx
    │   ├── AddProduct.jsx
    │   ├── Blog.jsx
    │   ├── Collection.jsx
    │   └── Home.jsx
    ├── App.jsx
    └── main.jsx
```

This is the structure visible in the supplied screenshots. Files not shown there, such as `package.json`, `index.html`, or backend files, are not included in this tree.

## 4. Folder and File Responsibilities

### `src/assets/`

- **`ProductCard.jsx`** – Reusable product-card UI.
- **`ProductCarousel.jsx`** – Reusable carousel for displaying products.
- **`shopData.js`** – Product and/or storefront data used by the frontend.
- **`StoreContext.jsx`** – Shared React context for store-wide state and actions.
- **`StoreModals.jsx`** – Store modal components and modal-related UI.
- **`styles.css`** – Shared CSS styles for the website.
- **`.gitkeep`** – Keeps the assets folder tracked by Git when needed.

### `src/components/`

- **`Brand.jsx`** – Brand section.
- **`Category.jsx`** – Product-category section.
- **`Dealstoday.jsx`** – Today's deals section.
- **`Footer.jsx`** – Shared website footer.
- **`Gift.jsx`** – Gift or promotional section.
- **`Header.jsx`** – Shared site header and navigation.
- **`Herosection.jsx`** – Main hero banner or promotional slider.
- **`Mostview.jsx`** – Most-viewed products section.
- **`Seller.jsx`** – Seller or best-seller product section, according to its implementation.

### `src/pages/`

- **`About.jsx`** – About the store page.
- **`Account.jsx`** – Customer account page or account UI.
- **`AddProduct.jsx`** – Add-product page or form.
- **`Blog.jsx`** – Blog page.
- **`Collection.jsx`** – Product collection listing page.
- **`Home.jsx`** – Home page, which can combine reusable sections from `components/`.

### Root files inside `src/`

- **`App.jsx`** – Main application component; commonly contains route definitions and shared layout.
- **`main.jsx`** – Frontend entry point; mounts the React application and imports the app and global CSS.

## 5. Website Pages and Sections

### Home Page

The home page can combine the header, hero banner, categories, today's deals, gift/promotional section, best sellers, most-viewed products, brand section, and footer.

### Collection Page

The collection page is intended to display products and may include category, size, and colour filters; sorting; product-count selection; grid/list layout; wishlist actions; and add-to-cart actions.

### Catalog Page

The supplied reference screenshot shows a product listing layout with a collection sidebar, product grid, product images, and product information. The current visible `src/pages/` screenshot does not show a separate `Catalog.jsx` file, so this README does not claim that one exists.

### Sale Page

The sale reference shows a collection sidebar, a Sale heading, an active category filter, sorting and item-count controls, and a product grid with sale pricing.

### About Page

The About reference shows an introductory store description followed by store-event / service information blocks, including delivery and product-quality content.

### Account Pages

The supplied references show an account registration form and an account dashboard. The dashboard reference includes profile details, order/address/wishlist summary cards, and account navigation. Real authentication and customer data require backend implementation and validation.

### Blog Page

The Blog reference shows a category sidebar and article previews with images, excerpts, dates, comment counts, and Read More actions.

### Product Cards and Carousel

The shared product components can be reused in multiple sections to keep product presentation consistent. Product details should come from a shared data source rather than being duplicated across pages.

## 6. UI Reference Screenshots

The following screenshots were supplied as visual references for the Shoprom website. They are stored in `docs/screenshots/` and embedded below. These are reference images, not proof that every displayed interaction is already implemented.

### Home Page

![Shoprom home page](src/screenshots/home(1).jpg)

### Collections Page

![Shoprom collections page](src/screenshots/collections.jpg)

### Catalog / Products Page

![Shoprom catalog page](src/screenshots/catalog.jpg)

### Sale Page

![Shoprom sale page](src/screenshots/sale.jpg)

### About Us Page

![Shoprom about page](src/screenshots/about.jpg)

### Account Dashboard

![Shoprom account dashboard](src/screenshots/account-dashboard.png)

### Account Registration Page

![Shoprom account registration page](src/screenshots/account.png)

### Blog Page

![Shoprom blog page](src/screenshots/blog.jpg)

## 7. Product Data

The project has previously used sample products such as:

| Product | Category | Example price | Example previous price |
|---|---|---:|---:|
| Modern Wooden Chair | Furniture | 2,499 | 3,299 |
| Gaming Console | Electronics | 39,999 | 45,999 |
| Premium Coffee | Food | 899 | 1,199 |
| Smart Watch | Electronics | 5,999 | 7,999 |

These are sample development values, not live inventory or verified store prices. Keep product names, prices, images, categories, and labels in `src/assets/shopData.js` or the database once the backend is connected.

## 8. Shared Store State

`src/assets/StoreContext.jsx` is the shared context file in the current structure. Depending on its implementation, it can manage cart items and quantities, wishlist items, selected product, active modal, search text, selected currency, and shared store actions.

If cart and wishlist data are stored only in React state, they may reset after a page refresh unless persistence is implemented. A full-stack version can store customer-specific cart and wishlist data in MongoDB.

## 9. Installation and Running the Frontend

Install Node.js and npm, then check the versions:

```bash
node -v
npm -v
```

Open a terminal in the `shoprom` project folder (the folder containing the frontend `package.json`) and run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite. The default is often:

```text
http://localhost:5173/
```

### Important import check

The supplied project structure shows `App.jsx` and `main.jsx` inside `src`. If `main.jsx` imports the app directly, the import should match the actual filename:

```jsx
import App from "./App.jsx";
```

Do not import `./App.tsx` unless an `App.tsx` file actually exists.

## 10. Planned Backend Architecture

The intended full-stack setup uses Node.js, Express, MongoDB, and Mongoose. Backend files were not visible in the supplied folder screenshots, so this is a suggested future structure, not the current project tree:

```text
backend/
├── config/
│   └── db.js
├── controllers/
├── models/
├── routes/
├── middleware/
├── index.js
├── .env
└── package.json
```

Use one backend entry file that matches the `main` field and scripts in the backend `package.json`. Do not create duplicate entry files unless the project needs them.

### Suggested API route groups

| Route | Purpose |
|---|---|
| `/api/products` | List, search, and retrieve products |
| `/api/categories` | Retrieve product categories |
| `/api/auth` | Register and sign in |
| `/api/cart` | Read and update a customer's cart |
| `/api/wishlist` | Read and update a customer's wishlist |
| `/api/orders` | Create and retrieve orders |

These are proposed route names, not confirmation that the endpoints already exist.

## 11. Database Planning

Possible MongoDB collections include:

- **Products:** name, description, price, previous price, category, images, stock, tags
- **Users:** name, email, hashed password, and account metadata
- **Carts:** customer reference and cart items
- **Wishlists:** customer reference and saved product references
- **Orders:** customer, order items, verified totals, delivery details, and order status

Use Mongoose schemas and validation. Passwords must be stored as secure hashes, never as plain text.

## 12. Styling and Responsive Design

The shared stylesheet visible in the project is `src/assets/styles.css`. Keep typography, colours, spacing, buttons, and responsive rules consistent across the site. Test desktop, tablet, and mobile screen sizes. Check that navigation, product grids, forms, images, and cart controls remain usable on small screens.

## 13. Common Development Issues

### Vite cannot resolve `./App.tsx`

Check `src/main.jsx`. The actual file shown in the project is `App.jsx`, so use:

```jsx
import App from "./App.jsx";
```

### Vite cannot find a package in `node_modules`

From the folder containing the correct `package.json`, run:

```bash
npm install
```

If dependencies are damaged, stop the development server and reinstall dependencies. Do not delete the `src` folder or source files.

### The development server is already running

Stop the existing process with `Ctrl + C`, then run:

```bash
npm run dev
```

### MongoDB connection error

When the backend is added, check that MongoDB is running, the connection string is correct, environment variables are loaded, and database permissions are valid.

## 14. Testing Checklist

- [ ] Vite starts without errors.
- [ ] `main.jsx` imports the correct `App.jsx` filename.
- [ ] Home page loads.
- [ ] Header links navigate to the correct pages.
- [ ] Product sections display the expected data.
- [ ] Collection filters and sorting work, if implemented.
- [ ] Wishlist add/remove works, if implemented.
- [ ] Cart add/remove and quantity changes work, if implemented.
- [ ] Account forms validate input, if implemented.
- [ ] Layout works on desktop and mobile.
- [ ] Backend routes are tested in Postman, after implementation.
- [ ] MongoDB reads and writes are tested, after database connection.

## 15. Production Build

Create a production frontend build:

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

Deploy the frontend to a suitable static hosting provider. Deploy the Express backend separately to a Node.js-compatible hosting provider, and configure production environment variables and database access there.

## 16. Security Notes

- Never upload `.env` or secret keys to GitHub.
- Add `.env` and `node_modules` to `.gitignore`.
- Hash passwords with a suitable password-hashing library.
- Validate incoming API data on the server.
- Protect private routes with authentication and authorization.
- Calculate order totals on the server using trusted product prices.
- Use HTTPS in production.
- Use a trusted payment provider rather than storing payment-card details yourself.

## 17. Git and GitHub

Typical Git commands:

```bash
git status
git add .
git commit -m "Update Shoprom website"
git push
```

Review files before committing. Never commit `node_modules`, `.env`, secrets, or private customer data.

## 18. Future Improvements

1. Complete and test all storefront pages.
2. Improve responsive layouts for mobile and tablet.
3. Connect product listings to MongoDB through the Express API.
4. Add secure registration and login.
5. Persist cart and wishlist data.
6. Add product stock and category management.
7. Implement checkout through a payment provider.
8. Add order history and order tracking.
9. Add admin tools for managing products and orders.
10. Add automated tests and production monitoring.

## 19. Project Status

This README documents the frontend structure visible in the supplied screenshots, the supplied UI reference images, and the intended full-stack direction.

- **Frontend structure:** based on the supplied VS Code screenshots.
- **UI references:** eight screenshots are included under `docs/screenshots/`.
- **Frontend functionality:** verify each page and interaction in the browser.
- **Express API:** planned; mark complete after routes are implemented and tested.
- **MongoDB:** planned; mark complete after successful database reads and writes.
- **Authentication and checkout:** mark complete only after secure end-to-end testing.

## Author

**Mahek Faldu**

Designer & Developer of the Shoprom Wholesale E-Commerce Website
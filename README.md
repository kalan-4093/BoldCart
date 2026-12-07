# BoldCart

BoldCart is a responsive demo e-commerce storefront with a Daraz-inspired shopping journey and an original neo-brutalist visual style. Browse product categories, search and filter finds, save favorites, manage a persistent cart, and try a frontend-only Cash on Delivery checkout.

The checkout is for demonstration only. It does not send orders, store checkout form details, process payments, or connect to a backend. Product imagery is loaded from Unsplash over the internet.

## Features

- Home page with promotional hero, featured categories, flash finds, popular products, new arrivals, and newsletter demo form.
- Shop, category, search results, and flash deals pages with category, price, rating, and sort controls.
- Product detail pages with descriptions, specifications, quantity selection, related finds, and wishlist/cart actions.
- Cart quantity controls, removal, clear cart, subtotal, shipping estimate, and total.
- Wishlist with saved items and move-to-cart action.
- Demo checkout and confirmation page using Cash on Delivery as a sample option.
- About and contact pages, responsive navigation, empty states, and a not-found page.
- Cart and wishlist are saved in LocalStorage. Checkout details are only used while the form is open.

## Technologies

- React and JavaScript
- Vite
- Tailwind CSS 4 with a custom CSS design system
- React Router DOM
- Lucide React
- React Context API and LocalStorage
- npm

## Requirements

- Node.js 22 (Node.js 22.12 or newer is recommended for the current Vite toolchain)
- npm (included with Node.js)

## Install and run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## GitHub setup

Create an empty repository on GitHub, then run these commands from this project folder. Replace the remote URL with the HTTPS URL of your repository.

```bash
git init
git add .
git commit -m "Build BoldCart e-commerce storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

The included GitHub Actions workflow runs on pushes to `main`, pull requests targeting `main`, and manual runs. It checks out the project, sets up Node.js 22 with npm caching, runs `npm ci`, then runs `npm run build`. It needs only read access to repository contents and does not use secrets.

To run the workflow manually:

1. Push `.github/workflows/ci.yml` to the repository's `main` branch.
2. Open the repository on GitHub and choose **Actions**.
3. Choose **Build** in the workflow list, select **Run workflow**, and confirm the `main` branch.

## Deploy to Vercel

1. Push the project to GitHub.
2. Sign in to Vercel, choose **Add New… → Project**, and import the GitHub repository.
3. Use these project settings:

   - Framework preset: **Vite**
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `dist`

4. Leave environment variables empty; the demo does not need API keys or deployment secrets.
5. Deploy. Vercel's Git integration will build and deploy future pushes to the connected production branch automatically. Pull requests receive preview deployments when enabled for the project.

`vercel.json` includes a rewrite to `index.html` so React Router routes also work when opened directly or refreshed.

## Project layout

```text
src/
  components/   Shared header, footer, product card, and product grid
  context/      Cart and wishlist state
  data/         Demo products and categories
  pages/        Home, shop, category, detail, cart, checkout, and info pages
  styles.css    Responsive brutalist design system
  App.jsx       Route definitions
  main.jsx      React entry point
.github/workflows/ci.yml
```

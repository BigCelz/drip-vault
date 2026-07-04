# DripVault 🛍️

A modern client-side e-commerce storefront for male fashion and sportswear — jerseys, sneakers, and street style — built with React and JavaScript.

---

## Tech Stack

- **React** + **JavaScript** — component architecture and type safety
- **Tailwind CSS** — utility-first styling with custom design tokens
- **Paystack** — payment integration at checkout
- **React Router** — client-side routing
- **Lucide React** — iconography
- **React Icons** — iconography

---

## Features

### Storefront
- **Home** — hero section and featured product highlights
- **Shop** — product grid with category filtering and search
- **Cart** — add/remove items, quantity control, running total
- **Checkout** — order form with Paystack payment integration
- **Order Confirmation** — post-payment success screen
- **About** — brand page

### Admin Panel
- **Auth** — protected admin routes
- **Dashboard** — store overview
- **Products** — full CRUD: add, edit, delete products with image preview, category, price, stock status, and form validation

---

## Project Structure

```
src/
├── client/
│   ├── pages/          # Home, Shop, Cart, Checkout, OrderConfirmation, About
│   ├── components/     # Navbar, Footer, shared UI
│   └── data/           # products.ts, categories
├── admin/
│   ├── pages/          # Dashboard, AdminProducts
│   ├── components/     # Admin Navbar, Sidebar
│   └── auth/           # Admin login + route protection
└── main.tsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Payment

Checkout is powered by **Paystack**. To configure:

1. Create an account at [paystack.com](https://paystack.com)
2. Copy your **public key** from the dashboard
3. Set it in your environment:

```env
VITE_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxxxxx
```

---

## License

Private client project. All rights reserved.

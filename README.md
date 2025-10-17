# BiTechX CRUD App

A modern product management application built with Next.js, featuring authentication, full CRUD operations, search, and filtering.

## Features

- **Email Authentication** - Simple login with JWT tokens
- **Product Management** - Create, read, update, delete products
- **Search & Filter** - Real-time search with category filtering


## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Redux Toolkit** for state management
- **Tailwind CSS v4** + **shadcn/ui** components
- **BitechX API** for backend services

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   # Create .env.local file
   echo "API_BASE_URL=https://api.bitechx.com" > .env.local
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open app:** http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
├── app/                    # Next.js pages (App Router)
│   ├── login/             # Authentication
│   └── products/          # Product management
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── auth/             # Auth components
│   ├── products/         # Product components
│   └── layout/           # Layout components
├── lib/                   # Utilities & API client
├── store/                 # Redux state management
└── hooks/                 # Custom React hooks
```

## API Integration

The app connects to **BitechX API** at `https://api.bitechx.com`

**Key endpoints:**
- `POST /auth` - Login with email
- `GET /products` - List products (with pagination/filtering)
- `GET /products/:slug` - Get product details
- `POST /products` - Create new product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

All requests include JWT authentication headers.

## How to Use

1. **Login** - Enter any valid email address
2. **View Products** - Browse the product catalog with pagination
3. **Search** - Use the search bar to find specific products
4. **Filter** - Select categories to filter products
5. **Create** - Click "Add Product" to create new products
6. **Edit** - Click edit button on any product to modify it
7. **Delete** - Click delete button with confirmation modal
8. **Details** - Click on product cards to view full details

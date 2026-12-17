# OceanFresh – Fish E-Commerce (MERN)

A responsive seafood storefront with a customer homepage and product CRUD administration.


## Live Demo
https://oceanfresh-fish-ecommerce.vercel.app

## GitHub Repository
https://github.com/Afraa45/oceanfresh-fish-ecommerce

## Stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose

## Requirements covered
- Responsive homepage, navigation, hero/CTA, categories, featured products, footer
- Homepage products loaded from the backend API (not hardcoded product cards)
- Create, read, update, delete products
- Product fields: name, description, category, price, image URL, stock quantity/availability
- Client/server validation, delete confirmation, loading/success/error states
- REST endpoints: POST/GET/GET by ID/PUT/DELETE `/api/products`
- Invalid IDs, missing products, database and request errors handled
- Separate frontend/backend, environment variables, sample seed data

## Prerequisites
Install Node.js (LTS) and use either a local MongoDB installation or a MongoDB Atlas database.

For MongoDB Atlas:
- Create a free MongoDB Atlas cluster.
- Create a database user with a username and password.
- Allow your IP address in Network Access.
- Copy the MongoDB connection string.
- Add the connection string to `backend/.env` as `MONGODB_URI`.


## Environment Variables

### Backend (`backend/.env`)

Create a `.env` file inside the backend folder:

PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development

### Frontend (`frontend/.env`)

Create a `.env` file inside the frontend folder:

VITE_API_URL=http://localhost:5000/api

Replace the MongoDB connection string with your own credentials.

Never upload `.env` files or expose database passwords on GitHub.


**Important:** Never upload your `.env` file or expose your MongoDB password on GitHub.

## 1. Backend
```bash
cd backend
npm install
```
Create `backend/.env` from `.env.example` and set `MONGODB_URI`.
```bash
npm run seed
npm run dev
```
Backend runs at `http://localhost:5000`.

## 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (normally `http://localhost:5173`).

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

## Notes
- The frontend expects the API at `http://localhost:5000/api` by default. Set `VITE_API_URL` in `frontend/.env` if needed.
- Product images use public image URLs. Replace sample URLs with suitable images if desired.
- The admin panel is intentionally simple and has no authentication because authentication is not part of the supplied assessment requirements.
- Before submission, test all CRUD operations, update this README with your own repository/live-demo links, and push the project to your GitHub account.

# E-Commerce API

## Project Goal
The eCommerce API is a backend service built with Node.js and Express to manage online store products and shopping carts using MongoDB.

## User Stories
- As a shopper, I can view products.
- As a shopper, I can create a cart and add items to it.
- As an admin, I can add or edit products.
- As a shopper, I can remove an item from my cart.

## Role Access
- Use the `x-role` header with `shopper` or `admin` to control access.
- Product create/update/delete endpoints require the `admin` role.
- Cart endpoints require the `shopper` or `admin` role.

## Project Structure
- routes/
- controllers/
- models/
- services/
- config/
- db/
- middleware/

## Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file.
3. Start the server:
   ```bash
   npm start
   ```

## Environment Variables
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce-api
```

## Seed Data
```bash
npm run seed
```

## API Endpoints
- GET /api/products
- POST /api/products
- PUT /api/products/:id
- DELETE /api/products/:id
- POST /api/carts
- GET /api/carts/:id
- POST /api/carts/:id/items

## Tech Stack
- Node.js
- Express
- MongoDB
- Mongoose
- dotenv

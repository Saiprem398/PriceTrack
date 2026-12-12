# PriceTrack – Product Price History Tracking API

A backend-only Node.js, Express and MongoDB API for users to save products and manually record price changes over time.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Add, view, update and delete products
- Manually record product price changes
- View price history with lowest and highest recorded price
- Search by product name
- Filter by store
- Pagination
- Users can access only their own products

## Important

Prices are entered manually through API requests (for example, using Postman). This project does not automatically scrape Amazon, Flipkart or fetch live prices.

## Setup

1. Install Node.js.
2. Extract this project ZIP.
3. Open the `PriceTrack` folder in VS Code.
4. Run:

   ```bash
   npm install
   ```

5. Rename `.env.example` to `.env`.
6. Add your MongoDB Atlas connection string and a new JWT secret in `.env`.

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string_for_pricetrack
   JWT_SECRET=your_long_random_secret
   ```

   Use your existing Atlas cluster if you want, but use `/pricetrack` as the database name. Do not share `.env` or upload it to GitHub.

7. Start the server:

   ```bash
   npm run dev
   ```

8. Open `http://localhost:5000`.

## API endpoints

All product endpoints and `/api/users/profile` require this header after login:

`Authorization: Bearer YOUR_TOKEN`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/users/register` | Register |
| POST | `/api/users/login` | Login |
| GET | `/api/users/profile` | Logged-in user profile |
| POST | `/api/products` | Add product |
| GET | `/api/products` | List products |
| GET | `/api/products?search=phone` | Search product name |
| GET | `/api/products?store=Amazon` | Filter by store |
| GET | `/api/products?page=1&limit=5` | Pagination |
| GET | `/api/products/:id` | Get one product |
| PUT | `/api/products/:id` | Update product |
| PUT | `/api/products/:id/price` | Record a new price |
| GET | `/api/products/:id/history` | Get price history |
| DELETE | `/api/products/:id` | Delete product and its history |

## Postman examples

### Register

POST `http://localhost:5000/api/users/register`

```json
{
  "name": "Prem",
  "email": "prem@example.com",
  "password": "prem123"
}
```

### Login

POST `http://localhost:5000/api/users/login`

```json
{
  "email": "prem@example.com",
  "password": "prem123"
}
```

Copy the returned token and use it as a Bearer Token in Postman for protected endpoints.

### Add product

POST `http://localhost:5000/api/products`

```json
{
  "name": "iPhone 16",
  "store": "Amazon",
  "link": "https://example.com/product",
  "price": 60000
}
```

### Update price

PUT `http://localhost:5000/api/products/PRODUCT_ID/price`

```json
{
  "price": 58000
}
```

### Get price history

GET `http://localhost:5000/api/products/PRODUCT_ID/history`

## Project structure

```text
PriceTrack/
├── config/
│   └── db.js
├── controllers/
│   ├── productController.js
│   └── userController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── PriceHistory.js
│   ├── Product.js
│   └── User.js
├── routes/
│   ├── productRoutes.js
│   └── userRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

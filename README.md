
# Role-Based Inventory & Order Management System

This is a **full-stack project** with **frontend** and **backend** folders. It is a Role-Based Inventory & Order Management System with **Admin** and **Client** roles.  

- **Frontend:** React, Vite, Tailwind CSS  
- **Backend:** Node.js, Express, MongoDB  


## Roles & Access

### Admin
- Can be created via Postman or directly in MongoDB
- **Sample Postman Request:**

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Ali Hassan",
  "email": "admin@gmail.com",
  "password": "aliHassan@1",
  "role": "admin"
}


* **Permissions / Access:**

  * Admin Dashboard
  * Products (CRUD)
  * Variants (CRUD)
  * Inventory Management
  * Users (CRUD)

### Client

* Can view and place orders only
* **Permissions / Access:**

  * Client Dashboard
  * Products (View & Place Orders)
  * Cart
  * Wishlist
  * Product Details with Variants
  * Own Order History (cannot see other clients’ orders)

---

## Backend

### Packages

**Dependencies:**

```json
"bcryptjs", "cors", "dotenv", "express", "express-rate-limit", 
"express-validator", "helmet", "hpp", "jsonwebtoken", 
"mongoose", "morgan", "node-cache"
```

**Dev Dependencies:**

```json
"nodemon"
```

### Start Backend

```bash
cd backend
npm install
npm run dev     # Starts server with nodemon
npm run start   # Starts server normally
```

---

## Frontend

### Packages

**Dependencies:**

```json
"react", "react-dom", "react-router-dom", "axios", 
"@reduxjs/toolkit", "react-redux", "react-hook-form", 
"yup", "lucide-react", "react-toastify"
```

**Dev Dependencies:**

```json
"vite", "tailwindcss", "eslint", "prettier"
```

### Start Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Features / Screenshots

### Admin Side

* **Dashboard:** Overview of system metrics
* **Products:** Create, Update, Delete products
* **Variants:** Manage product variants (size, color, stock)
* **Inventory:** Track low-stock items and total stock
* **Users:** Create and manage users


### Client Side

* **Dashboard:** Shows order summary
* **Products:** Browse products, view details with variants
* **Cart:** Add/remove items, adjust quantity, checkout
* **Wishlist:** Save favourite products
* **Orders:** View own order history


## Notes

* Admin must be created manually first via Postman or MongoDB
* Role-based access is enforced in both frontend and backend
* Notifications for errors or success (e.g., order placed, insufficient stock) are handled using **React Toastify**

---

## Environment Variables (`.env`)

```
MONGO_URI=
PORT=5000
JWT_SECRET=your_jwt_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m "Add some feature"`
4. Push to the branch: `git push origin feature-name`
5. Open a Pull Request

---

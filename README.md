# 🛒 React E-Commerce Application (API Integration)

A simple and responsive e-commerce web application built using **React + Vite**.  
The application consumes a public API to display products, allows searching, filtering, sorting, viewing product details, and managing a cart (UI only).

This project is created as part of a **React Frontend Assignment** to demonstrate API integration, state management, routing, and clean UI design.

---

## 🎯 Objective

To build a real-world e-commerce frontend application using **React functional components**, **Hooks**, and **Tailwind CSS**, following best practices.

---

## 🔗 API Used

- https://dummyjson.com/products  

The API provides:
- Product list
- Product details
- Category, price, rating, images, etc.

---

## 🧩 Features Implemented

### ✅ Mandatory Features

- Product listing fetched from API
- Product card with:
  - Image
  - Title
  - Price
  - Rating
- Search products by name
- Filter products by category
- Sort products by:
  - Price
  - Rating
- Product details page using **React Router**
- Loading, error, and empty states handling
- Responsive layout (mobile, tablet, desktop)

---

### ⭐ Bonus Features

- Add to Cart (UI only)
- Cart state managed using **Context API**
- Cart page with remove functionality
- Custom hook for API logic (`useProducts`)
- Clean and reusable component structure

---

## 🛠️ Tech Stack

- **React (Functional Components)**
- **Vite**
- **JavaScript (ES6+)**
- **React Router DOM**
- **Tailwind CSS**
- **Context API**
- **Axios**

---

## 📁 Project Folder Structure
```bash
src/
│
├── api/
│ └── productApi.js
│
├── components/
| ├── ErrorMessage.jsx
| ├── Loader.jsx
│ ├── Navbar.jsx
│ ├── ProductCard.jsx
│ ├── Filters.jsx
│
├── context/
│ └── CartContext.jsx
│
├── hooks/
│ └── useProducts.js
│
├── pages/
│ ├── Home.jsx
│ ├── ProductDetails.jsx
│ └── Cart.jsx
│
├── App.jsx
├── main.jsx
├── index.css
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Nitishkumar8521/react-ecommerce.git
cd react-ecommerce
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Install Tailwind CSS (If not already installed)
```bash
npm install -D tailwindcss@3 postcss autoprefixer
```

### 4️⃣ Start Development Server
```bash
npm run dev
```


#### The app will run on:
```bash
http://localhost:5173
```
## 📸 Screenshots

### Home Page
![Home Page](https://github.com/Nitishkumar8521/react-ecommerce/blob/main/screenshots/home.jpg)

### Product Details Page
![Product Details](https://github.com/Nitishkumar8521/react-ecommerce/blob/main/screenshots/productDetails.jpg)

### Cart Page
![Cart Page](https://github.com/Nitishkumar8521/react-ecommerce/blob/main/screenshots/cart.jpg)

## 👤 Author

Nitish Kumar Singh<br />
B.Tech – Computer Science & Engineering<br />
Aspiring Frontend / Full Stack Developer<br />

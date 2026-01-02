# BanaCrafts - Banasthali Handmade Crafts E-Commerce Platform

A full-stack MERN e-commerce platform designed to showcase and sell handmade crafts created by students and women artisans of Banasthali Vidyapith, promoting women empowerment, sustainable handmade products, and Indian cultural heritage.

## 🎯 Project Overview

BanaCrafts is a social-impact e-commerce platform that serves as a digital heritage bazaar, connecting customers with authentic handmade crafts while supporting women artisans. This is a final-year B.Tech project with production-ready code.

### Key Features

- **Multi-Role System**: Customer, Seller, and Admin portals
- **Product Management**: Full CRUD with images, categories, tags, and return policies
- **Shopping Cart**: Persistent cart with stock validation
- **Order Management**: Multi-seller order support with status tracking
- **Payment Integration**: Razorpay UPI and Cash on Delivery
- **Artisan Profiles**: Showcase artisan stories and achievements
- **Exchange/Return System**: Flexible return policies and open-box delivery
- **Email Notifications**: Automated order confirmations
- **Discount System**: Admin and seller-managed discounts

## 🛠️ Tech Stack

### Frontend
- **React.js** (Vite) - Fast, modern UI development
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS with custom Indian heritage theme
- **Axios** - HTTP client
- **React Icons** - Icon library

### Backend
- **Node.js** & **Express.js** - Server and API
- **MongoDB** & **Mongoose** - Database and ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Cloudinary** - Image storage and CDN
- **Razorpay** - Payment gateway (UPI only)
- **Nodemailer** - Email service

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Cloudinary account
- Razorpay account
- Gmail account (for email service)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
cd vite-project
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/banacrafts

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here_change_in_production

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Email Configuration (Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
EMAIL_FROM=BanaCrafts <noreply@banacrafts.com>

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
# From project root
npm install
```

Create `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📁 Project Structure

```
vite-project/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Design System

The application uses a custom Indian heritage color palette:

- **Primary**: Deep Maroon (#8B2635)
- **Secondary**: Terracotta (#A0522D)
- **Neutral**: Beige/Cream (#faf8f5)
- **Accent**: Muted Gold (#D4AF37)

## 🔐 User Roles

### Customer
- Browse and search products
- Add items to cart
- Place orders with UPI or Cash payment
- Track order status
- Request exchanges (if eligible)

### Seller
- Manage products (CRUD)
- Set return policies
- View and manage orders
- Create discounts
- Update order status

### Admin
- Manage all users
- View all orders
- Create platform-wide discounts
- Manage artisan profiles
- Export payment records

## 💳 Payment & Delivery

### Payment Methods
- **UPI**: Via Razorpay integration
- **Cash on Delivery**: Manual confirmation

### Delivery Options
- **Self Pick-up**: No delivery charges
- **Seller-Managed Delivery**: With delivery charges and open-box option

## 📧 Email Notifications

Automated emails are sent for:
- Order confirmation with order details
- Payment status
- Delivery method information

## 🧪 Testing

1. **Register Users**: Create accounts for Customer, Seller, and Admin roles
2. **Add Products**: As Seller, add products with images
3. **Browse & Shop**: As Customer, browse and add to cart
4. **Place Order**: Complete checkout with UPI or Cash
5. **Manage Orders**: Update status as Seller
6. **Admin Functions**: Manage users, view all orders, export payments

## 📝 Future Enhancements

- Product reviews and ratings
- Wishlist functionality
- Advanced search with filters
- Order tracking with notifications
- Seller analytics dashboard

## ⚠️ Important Notes

- **No AI/ML**: Simple search and filtering only
- **Payment Scope**: UPI and Cash only (no cards/net banking)
- **Image Storage**: All images stored in Cloudinary
- **Email**: Requires Gmail app-specific password
- **Security**: Change JWT_SECRET in production

## 👥 Authors

BanaCrafts Team - Banasthali Vidyapith

## 📄 License

This project is created for educational purposes as a final-year B.Tech project.

---

**BanaCrafts** - Handmade with Love ❤️

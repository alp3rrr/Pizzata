# 🍕 Pizzata - Modern Food Ordering Platform

[![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.2.0-green)](https://www.mongodb.com/)
[![Stripe](https://img.shields.io/badge/Stripe-14.3.0-purple)](https://stripe.com/)

Pizzata is a modern, full-stack food ordering platform built with Next.js, featuring a seamless ordering experience for customers and comprehensive management tools for restaurant owners.

## ✨ Features

- 🔐 **User Authentication** - Secure login and registration system
- 🛒 **Shopping Cart** - Real-time cart management with flying animation
- 💳 **Stripe Integration** - Secure payment processing
- 📱 **Responsive Design** - Works perfectly on all devices
- 🏪 **Restaurant Management** - Complete menu and order management system
- 📦 **Order Tracking** - Real-time order status updates
- 👤 **User Profiles** - Customizable user profiles with order history
- 🖼️ **Image Upload** - AWS S3 integration for image storage
- 🎯 **Category Management** - Organize menu items by categories

## 🚀 Tech Stack

- **Frontend:**
  - Next.js 14
  - React 18
  - TailwindCSS
  - Material-UI Components
  - React Hot Toast
  - Styled Components

- **Backend:**
  - MongoDB
  - Next.js API Routes
  - NextAuth.js
  - AWS S3
  - Stripe Payment Integration

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/pizzata.git
cd pizzata
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file with the following variables:
```env
MONGODB_URI=your_mongodb_uri
NEXTAUTH_SECRET=your_nextauth_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
AWS_ACCESS_KEY=your_aws_access_key
AWS_SECRET_KEY=your_aws_secret_key
AWS_REGION=your_aws_region
```

4. Run the development server:
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📱 Project Structure

- `/src/app` - Next.js pages and API routes
- `/src/components` - Reusable React components
- `/backend` - Backend models and configurations
- `/public` - Static assets

## 🔑 Key Features Explained

### User Roles
- **Customers** can browse menus, place orders, and track delivery
- **Restaurant Owners** can manage menus, process orders, and track sales
- **Admins** have full system access including user management

### Order Flow
1. Customer browses menu and adds items to cart
2. Customer proceeds to checkout with Stripe integration
3. Restaurant receives order notification
4. Order status updates in real-time
5. Delivery tracking and confirmation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📫 Contact

For any queries or support, please open an issue in the repository.

---

Made with ❤️ using Next.js and MongoDB

# 🛒 Professional MERN Stack Ecommerce Platform

A complete, production-ready ecommerce platform built with the MERN stack (MongoDB, Express.js, React, Node.js) and TypeScript.

## 🚀 Features

### 🔐 Authentication & Authorization
- User registration and login
- JWT-based authentication
- Password reset functionality
- Role-based access control (User/Admin)
- Secure password hashing with bcrypt

### 🛍️ Product Management
- Complete product catalog with categories
- Product search and filtering
- Product reviews and ratings
- Image upload with Cloudinary
- Inventory management
- Featured products

### 🛒 Shopping Cart
- Add/remove products from cart
- Update quantities
- Persistent cart storage
- Real-time cart updates

### 📦 Order Management
- Complete order processing
- Order tracking
- Order history
- Admin order management
- Multiple payment methods

### 💳 Payment Integration
- Stripe payment processing
- Secure payment handling
- Payment confirmation
- Order status updates

### 📊 Admin Dashboard
- Product management
- Order management
- User management
- Sales analytics
- Inventory tracking

### 🎨 Modern UI/UX
- Responsive design with TailwindCSS
- Modern component library
- Smooth animations
- Mobile-first approach
- Dark/light theme support

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Stripe** - Payment processing
- **Cloudinary** - Image management
- **Nodemailer** - Email service

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Headless UI** - Accessible components

## 📁 Project Structure

```
mern-ecommerce/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript types
│   │   └── server.ts        # Main server file
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   └── styles/          # CSS styles
│   ├── package.json
│   └── tailwind.config.js
└── shared/
    └── types/               # Shared TypeScript types
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mern-ecommerce
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   
   Create `.env` file in the backend directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/mern-ecommerce
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   STRIPE_SECRET_KEY=your-stripe-secret-key
   STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   FRONTEND_URL=http://localhost:3000
   ```

   Create `.env` file in the frontend directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
   ```

### Running the Application

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/forgot-password` - Forgot password
- `PUT /api/auth/reset-password/:token` - Reset password

### Product Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/search` - Search products
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `POST /api/products/:id/reviews` - Create product review

### Order Endpoints
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/my-orders` - Get user orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/pay` - Update order to paid
- `PUT /api/orders/:id/deliver` - Update order to delivered (Admin)

### User Endpoints
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user (Admin)
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment (Heroku)
1. Create a Heroku app
2. Set environment variables
3. Deploy the backend
4. Update frontend API URL

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend
2. Deploy to your preferred platform
3. Set environment variables

### Database (MongoDB Atlas)
1. Create a MongoDB Atlas account
2. Create a cluster
3. Get connection string
4. Update MONGODB_URI in backend .env

## 🔧 Configuration

### Stripe Setup
1. Create a Stripe account
2. Get API keys from dashboard
3. Add keys to environment variables

### Cloudinary Setup
1. Create a Cloudinary account
2. Get cloud name and API credentials
3. Add to environment variables

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Support

For support, email support@ecommerce.com or create an issue in the repository.

## 🎯 Roadmap

- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] Mobile app (React Native)
- [ ] Advanced search with Elasticsearch
- [ ] Real-time notifications
- [ ] Advanced inventory management
- [ ] Multi-vendor support
- [ ] Advanced reporting

---

Built with ❤️ using the MERN stack
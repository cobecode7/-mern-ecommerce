# 🚀 Deployment Guide

This guide will help you deploy your MERN Ecommerce application to production.

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Heroku account (for backend)
- Vercel/Netlify account (for frontend)
- Stripe account (for payments)
- Cloudinary account (for images)

## 🗄️ Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free account
   - Create a new cluster

2. **Configure Database Access**
   - Go to Database Access
   - Create a new database user
   - Set username and password
   - Grant read/write permissions

3. **Configure Network Access**
   - Go to Network Access
   - Add IP address (0.0.0.0/0 for all IPs)
   - Or add your specific IP addresses

4. **Get Connection String**
   - Go to Clusters
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string

## 🔧 Environment Variables Setup

### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-ecommerce?retryWrites=true&w=majority

# JWT
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
JWT_EXPIRE=7d

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Stripe (for payments)
STRIPE_SECRET_KEY=sk_live_your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=pk_live_your-stripe-publishable-key

# Email (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL
FRONTEND_URL=https://your-frontend-domain.com
```

### Frontend Environment Variables

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=https://your-backend-domain.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your-stripe-publishable-key
```

## 🚀 Backend Deployment (Heroku)

### 1. Prepare Backend for Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name-backend
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your-mongodb-connection-string
   heroku config:set JWT_SECRET=your-jwt-secret
   heroku config:set JWT_EXPIRE=7d
   heroku config:set CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   heroku config:set CLOUDINARY_API_KEY=your-cloudinary-api-key
   heroku config:set CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   heroku config:set STRIPE_SECRET_KEY=your-stripe-secret-key
   heroku config:set STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
   heroku config:set EMAIL_HOST=smtp.gmail.com
   heroku config:set EMAIL_PORT=587
   heroku config:set EMAIL_USER=your-email@gmail.com
   heroku config:set EMAIL_PASS=your-app-password
   heroku config:set FRONTEND_URL=https://your-frontend-domain.com
   ```

5. **Deploy to Heroku**
   ```bash
   git add .
   git commit -m "Deploy backend to Heroku"
   git push heroku main
   ```

### 2. Alternative: Deploy to Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**
   ```bash
   railway login
   ```

3. **Deploy**
   ```bash
   cd backend
   railway deploy
   ```

## 🌐 Frontend Deployment (Vercel)

### 1. Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd frontend
   vercel --prod
   ```

4. **Set Environment Variables in Vercel Dashboard**
   - Go to your project in Vercel dashboard
   - Go to Settings > Environment Variables
   - Add:
     - `VITE_API_URL`: https://your-backend-domain.com/api
     - `VITE_STRIPE_PUBLISHABLE_KEY`: your-stripe-publishable-key

### 2. Alternative: Deploy to Netlify

1. **Build the project**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository

3. **Set Environment Variables**
   - Go to Site settings > Environment variables
   - Add the same variables as Vercel

## 🔐 Stripe Setup

### 1. Create Stripe Account

1. Go to [Stripe](https://stripe.com)
2. Create an account
3. Complete account verification

### 2. Get API Keys

1. Go to Developers > API keys
2. Copy your publishable key and secret key
3. Use test keys for development, live keys for production

### 3. Configure Webhooks (Optional)

1. Go to Developers > Webhooks
2. Add endpoint: `https://your-backend-domain.com/api/stripe/webhook`
3. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`

## 📸 Cloudinary Setup

### 1. Create Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com)
2. Create a free account
3. Go to Dashboard

### 2. Get Credentials

1. Copy Cloud Name, API Key, and API Secret
2. Add them to your environment variables

## 📧 Email Setup (Gmail)

### 1. Enable 2-Factor Authentication

1. Go to Google Account settings
2. Enable 2-factor authentication

### 2. Generate App Password

1. Go to Security > App passwords
2. Generate a new app password
3. Use this password in EMAIL_PASS

## 🧪 Testing Deployment

### 1. Test Backend

```bash
curl https://your-backend-domain.com/api/health
```

### 2. Test Frontend

1. Visit your frontend URL
2. Test user registration/login
3. Test product browsing
4. Test cart functionality
5. Test payment (use Stripe test cards)

### 3. Test Database

1. Register a new user
2. Check if user appears in MongoDB Atlas
3. Add products to cart
4. Complete an order

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Make sure FRONTEND_URL is set correctly in backend
   - Check if frontend URL matches exactly

2. **Database Connection Issues**
   - Verify MongoDB connection string
   - Check network access settings in MongoDB Atlas

3. **Stripe Payment Issues**
   - Verify API keys are correct
   - Check if using live keys in production

4. **Image Upload Issues**
   - Verify Cloudinary credentials
   - Check CLOUDINARY_* environment variables

### Logs

1. **Heroku Logs**
   ```bash
   heroku logs --tail
   ```

2. **Vercel Logs**
   - Check Vercel dashboard > Functions tab

## 📊 Monitoring

### 1. Backend Monitoring

- Use Heroku metrics dashboard
- Set up error tracking (Sentry)
- Monitor API response times

### 2. Frontend Monitoring

- Use Vercel analytics
- Set up error tracking (Sentry)
- Monitor page load times

### 3. Database Monitoring

- Use MongoDB Atlas monitoring
- Set up alerts for connection issues
- Monitor query performance

## 🔄 CI/CD Pipeline

### 1. GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: cd backend && npm install
      - run: cd backend && npm run build
      - run: git push heroku main

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: cd frontend && npm install
      - run: cd frontend && npm run build
      - run: vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## 🎯 Performance Optimization

### 1. Backend Optimization

- Enable compression
- Use Redis for caching
- Optimize database queries
- Implement rate limiting

### 2. Frontend Optimization

- Enable code splitting
- Optimize images
- Use CDN for static assets
- Implement lazy loading

### 3. Database Optimization

- Create proper indexes
- Use connection pooling
- Monitor slow queries
- Implement caching

## 🔒 Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Set secure JWT secrets
- [ ] Enable CORS properly
- [ ] Validate all inputs
- [ ] Use environment variables
- [ ] Enable rate limiting
- [ ] Set up monitoring
- [ ] Regular security updates

## 📈 Scaling

### 1. Horizontal Scaling

- Use load balancers
- Implement microservices
- Use container orchestration (Kubernetes)

### 2. Database Scaling

- Use MongoDB sharding
- Implement read replicas
- Use connection pooling

### 3. Caching

- Implement Redis caching
- Use CDN for static assets
- Cache API responses

---

🎉 **Congratulations!** Your MERN Ecommerce application is now deployed and ready for production use!
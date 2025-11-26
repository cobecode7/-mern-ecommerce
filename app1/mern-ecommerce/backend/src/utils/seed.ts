import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import Product from '../models/Product';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern-ecommerce');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedUsers = async () => {
  try {
    await User.deleteMany({});
    
    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: '123456',
        role: 'admin',
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: '123456',
        role: 'user',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: '123456',
        role: 'user',
      },
    ];

    await User.create(users);
    console.log('Users seeded successfully');
  } catch (error) {
    console.error('Error seeding users:', error);
  }
};

const seedProducts = async () => {
  try {
    await Product.deleteMany({});
    
    const products = [
      {
        name: 'iPhone 15 Pro',
        description: 'The latest iPhone with advanced camera system and A17 Pro chip',
        price: 999,
        originalPrice: 1099,
        category: 'Electronics',
        brand: 'Apple',
        images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'],
        stock: 50,
        sku: 'IPH15PRO001',
        weight: 187,
        dimensions: { length: 14.67, width: 7.15, height: 0.83 },
        colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
        rating: 4.8,
        numReviews: 125,
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Premium Android smartphone with S Pen and advanced AI features',
        price: 1199,
        originalPrice: 1299,
        category: 'Electronics',
        brand: 'Samsung',
        images: ['https://images.unsplash.com/photo-1511707171638-7114a4c0b3e0?w=500'],
        stock: 30,
        sku: 'SGS24ULT001',
        weight: 232,
        dimensions: { length: 16.24, width: 7.9, height: 0.88 },
        colors: ['Titanium Black', 'Titanium Gray', 'Titanium Violet', 'Titanium Yellow'],
        rating: 4.7,
        numReviews: 89,
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'MacBook Pro 16"',
        description: 'Powerful laptop with M3 Pro chip and Liquid Retina XDR display',
        price: 2499,
        originalPrice: 2699,
        category: 'Electronics',
        brand: 'Apple',
        images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'],
        stock: 20,
        sku: 'MBP16M3001',
        weight: 2100,
        dimensions: { length: 35.57, width: 24.81, height: 1.68 },
        colors: ['Space Gray', 'Silver'],
        rating: 4.9,
        numReviews: 67,
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Nike Air Max 270',
        description: 'Comfortable running shoes with Max Air unit for cushioning',
        price: 150,
        originalPrice: 180,
        category: 'Clothing',
        brand: 'Nike',
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
        stock: 100,
        sku: 'NAM270001',
        weight: 300,
        colors: ['Black', 'White', 'Red', 'Blue'],
        sizes: ['7', '8', '9', '10', '11', '12'],
        rating: 4.5,
        numReviews: 234,
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Adidas Ultraboost 22',
        description: 'High-performance running shoes with Boost midsole technology',
        price: 180,
        originalPrice: 200,
        category: 'Clothing',
        brand: 'Adidas',
        images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500'],
        stock: 75,
        sku: 'AUB22001',
        weight: 280,
        colors: ['Core Black', 'Cloud White', 'Solar Red'],
        sizes: ['7', '8', '9', '10', '11', '12'],
        rating: 4.6,
        numReviews: 156,
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'The Great Gatsby',
        description: 'Classic American novel by F. Scott Fitzgerald',
        price: 12,
        originalPrice: 15,
        category: 'Books',
        brand: 'Scribner',
        images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500'],
        stock: 200,
        sku: 'TGG001',
        weight: 200,
        rating: 4.8,
        numReviews: 89,
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'To Kill a Mockingbird',
        description: 'Pulitzer Prize-winning novel by Harper Lee',
        price: 14,
        originalPrice: 18,
        category: 'Books',
        brand: 'HarperCollins',
        images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500'],
        stock: 150,
        sku: 'TKAM001',
        weight: 250,
        rating: 4.9,
        numReviews: 112,
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Dyson V15 Detect',
        description: 'Cordless vacuum with laser dust detection and powerful suction',
        price: 649,
        originalPrice: 749,
        category: 'Home & Garden',
        brand: 'Dyson',
        images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500'],
        stock: 25,
        sku: 'DYSV15001',
        weight: 3000,
        dimensions: { length: 126, width: 25, height: 25 },
        rating: 4.7,
        numReviews: 78,
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'Instant Pot Duo 7-in-1',
        description: 'Electric pressure cooker with 7 cooking functions',
        price: 99,
        originalPrice: 129,
        category: 'Home & Garden',
        brand: 'Instant Pot',
        images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500'],
        stock: 40,
        sku: 'IPD7001',
        weight: 5000,
        dimensions: { length: 33, width: 33, height: 30 },
        rating: 4.6,
        numReviews: 203,
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Wilson Pro Staff Tennis Racket',
        description: 'Professional tennis racket used by top players',
        price: 249,
        originalPrice: 299,
        category: 'Sports',
        brand: 'Wilson',
        images: ['https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500'],
        stock: 15,
        sku: 'WPS001',
        weight: 320,
        dimensions: { length: 68.6, width: 25.4, height: 2.5 },
        rating: 4.8,
        numReviews: 45,
        isActive: true,
        isFeatured: false,
      },
    ];

    await Product.create(products);
    console.log('Products seeded successfully');
  } catch (error) {
    console.error('Error seeding products:', error);
  }
};

const seed = async () => {
  try {
    await connectDB();
    await seedUsers();
    await seedProducts();
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();
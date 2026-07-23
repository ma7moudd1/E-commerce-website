require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const ConnectDB = require('./db/connection');

const seedProducts = async () => {
  try {
    await ConnectDB();

    await Product.deleteMany({});

    const products = [
      {
        name: 'Laptop',
        price: 1200,
        description: 'Gaming laptop',
        category: 'electronics',
        image: 'https://example.com/laptop.jpg',
        stock: 10,
      },
      {
        name: 'Headphones',
        price: 150,
        description: 'Wireless headphones',
        category: 'electronics',
        image: 'https://example.com/headphones.jpg',
        stock: 25,
      },
      {
        name: 'Coffee Mug',
        price: 20,
        description: 'Ceramic coffee mug',
        category: 'home',
        image: 'https://example.com/mug.jpg',
        stock: 50,
      },
    ];

    const inserted = await Product.insertMany(products);
    console.log('Seed data inserted successfully:', inserted.length, 'products');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedProducts();

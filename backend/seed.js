const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const sampleProducts = [
  {
    name: 'Zaiden Signature Perfume',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    category: 'Perfumes',
    description: 'A captivating blend of wood and spice, the Zaiden Signature is crafted for the modern gentleman who desires to leave a lasting impression.',
    stock: 50
  },
  {
    name: 'Minimalist Platinum Ring',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=800',
    category: 'Jewellery',
    description: 'Crafted from pure platinum, this minimalist ring is elegant, timeless, and perfectly suited for any occasion.',
    stock: 15
  },
  {
    name: 'Oversized Streetwear Hoodie',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    category: 'Apparel',
    description: 'Premium heavyweight cotton hoodie designed for ultimate comfort and striking urban aesthetics. Essential core drop item.',
    stock: 100
  },
  {
    name: 'Midnight Noir Eau de Parfum',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&q=80&w=800',
    category: 'Perfumes',
    description: 'Intoxicating notes of black amber and vanilla. Perfect for evening wear and special occasions.',
    stock: 40
  },
  {
    name: 'Zaiden Heavy Cotton Tee',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    category: 'Apparel',
    description: 'Classic oversized white tee built with premium 240gsm cotton.',
    stock: 120
  },
  {
    name: 'Diamond Encrusted Pendant',
    price: 24500,
    image: 'https://images.unsplash.com/photo-1599643478524-fb506462a418?auto=format&fit=crop&q=80&w=800',
    category: 'Jewellery',
    description: 'VVS quality diamonds arranged in a subtle modern pattern with a delicate chain.',
    stock: 8
  }
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log('✅ Premium Sample Products Imported!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error seeding databse: ${error}`);
    process.exit(1);
  }
};

importData();

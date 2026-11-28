
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Sage Green Tote Bag",
    description: "A minimal everyday tote bag in a soft sage green shade.",
    price: 499,
    category: "Accessories",
    image: "https://placehold.co/600x600?text=Tote+Bag",
    stock: 20,
  },
  {
    name: "Classic Cream Sweater",
    description: "A cozy cream sweater for a clean and timeless look.",
    price: 1299,
    category: "Clothing",
    image: "https://placehold.co/600x600?text=Cream+Sweater",
    stock: 15,
  },
  {
    name: "Minimal Gold Earrings",
    description: "Elegant minimal gold-tone earrings for everyday wear.",
    price: 399,
    category: "Jewellery",
    image: "https://placehold.co/600x600?text=Gold+Earrings",
    stock: 30,
  },
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log("Sample products added successfully!");
  } catch (error) {
    console.error("Error adding products:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();

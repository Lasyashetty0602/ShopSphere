
import { products as localProducts } from "../data/products";

const API_URL = "http://localhost:5000/api/products";

export async function getProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Unable to fetch products");
    }

    const databaseProducts = await response.json();

    if (databaseProducts.length > 0) {
      return databaseProducts.map((product) => ({
        ...product,
        id: product._id,
        oldPrice: product.price,
        rating: 4.5,
        tag: "",
      }));
    }

    return localProducts;
  } catch (error) {
    console.error("Product API error:", error.message);
    return localProducts;
  }
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import { getProducts } from "../services/productService";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    try {
      const saved = localStorage.getItem("shopsphere-wishlist");
      setWishlist(saved ? JSON.parse(saved) : []);
    } catch {
      setWishlist([]);
    }
  }, []);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Could not load wishlist products:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const savedProducts = products.filter(product =>
    wishlist.map(String).includes(String(product.id))
  );

  function removeFromWishlist(id) {
    const updated = wishlist.filter(
      productId => String(productId) !== String(id)
    );

    try {
      localStorage.setItem(
        "shopsphere-wishlist",
        JSON.stringify(updated)
      );

      setWishlist(updated);
    } catch {
      alert("Could not update wishlist. Please try again.");
    }
  }

  return (
    <main className="wishlist-page wrap">
      <div className="eyebrow">
        <Heart size={14} />
        YOUR COLLECTION
      </div>

      <h1>Your Wishlist</h1>
      <p className="wishlist-subtitle">
        Your favourite finds, all in one place.
      </p>

      {loading ? (
        <div className="wishlist-empty">
          <h2>Loading your wishlist...</h2>
        </div>
      ) : savedProducts.length === 0 ? (
        <div className="wishlist-empty">
          <Heart size={35} />
          <h2>Your wishlist is waiting</h2>
          <p>Save products you love and find them here.</p>

          <Link to="/#shop" className="primary-btn">
            Explore collection
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {savedProducts.map(product => (
            <article key={product.id} className="wishlist-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
              </Link>

              <div className="wishlist-card-info">
                <span>{product.category}</span>

                <Link to={`/product/${product.id}`}>
                  <h2>{product.name}</h2>
                </Link>

                <strong>
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </strong>

                <div className="wishlist-actions">
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag size={15} />
                    Add to cart
                  </button>

                  <button
                    type="button"
                    className="wishlist-remove"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

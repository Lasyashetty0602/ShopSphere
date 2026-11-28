
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Heart,
  Minus,
  Plus
} from "lucide-react";

import { getProducts } from "../services/productService";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Could not load products:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const product = products.find(
    p => String(p.id) === String(id)
  );

  useEffect(() => {
    if (!product) return;

    try {
      const saved = localStorage.getItem("shopsphere-wishlist");
      const wishlist = saved ? JSON.parse(saved) : [];
      setLiked(wishlist.map(String).includes(String(product.id)));
    } catch {
      setLiked(false);
    }
  }, [product]);

  if (loading) {
    return (
      <main className="wrap not-found">
        <h2>Loading product...</h2>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="wrap not-found">
        <h2>Product not found</h2>
        <Link to="/">Back to shop</Link>
      </main>
    );
  }

  function toggleWishlist() {
    try {
      const saved = localStorage.getItem("shopsphere-wishlist");
      const wishlist = saved ? JSON.parse(saved) : [];

      const updated = wishlist.map(String).includes(String(product.id))
        ? wishlist.filter(productId => String(productId) !== String(product.id))
        : [...wishlist, product.id];

      localStorage.setItem(
        "shopsphere-wishlist",
        JSON.stringify(updated)
      );

      setLiked(updated.map(String).includes(String(product.id)));
    } catch {
      alert("Could not update wishlist. Please try again.");
    }
  }

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  }

  return (
    <main className="wrap detail-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} />
        Back to collection
      </Link>

      <div className="detail">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-copy">
          <div className="eyebrow">{product.category}</div>

          <h1>{product.name}</h1>

          <div className="rating">
            <Star size={14} fill="currentColor" />
            {product.rating || "4.5"}
            <span>· Customer favourite</span>
          </div>

          <div className="detail-price">
            ₹{Number(product.price).toLocaleString("en-IN")}

            {product.oldPrice &&
              Number(product.oldPrice) > Number(product.price) && (
                <del>
                  ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                </del>
              )}
          </div>

          <p>{product.description}</p>

          <div className="stock">
            ✓ In stock and ready to ship
          </div>

          <div className="detail-quantity">
            <span>Quantity</span>

            <div className="qty">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() =>
                  setQuantity(current => Math.max(1, current - 1))
                }
              >
                <Minus size={14} />
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= 10}
                onClick={() =>
                  setQuantity(current => Math.min(10, current + 1))
                }
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className="primary-btn wide"
              onClick={handleAddToCart}
            >
              <ShoppingBag size={17} />
              Add {quantity} to bag
            </button>

            <button
              type="button"
              className={liked ? "detail-heart liked" : "detail-heart"}
              onClick={toggleWishlist}
              aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={liked}
            >
              <Heart
                size={20}
                fill={liked ? "currentColor" : "none"}
              />
            </button>
          </div>

          <div className="detail-note">
            Secure checkout · Easy returns · Thoughtful service
          </div>
        </div>
      </div>
    </main>
  );
}


import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Star, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const [liked, setLiked] = useState(() => {
    try {
      const saved = localStorage.getItem("shopsphere-wishlist");
      return saved ? JSON.parse(saved).includes(product.id) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("shopsphere-wishlist");
      const wishlist = saved ? JSON.parse(saved) : [];
      setLiked(wishlist.includes(product.id));
    } catch {
      setLiked(false);
    }
  }, [product.id]);

  function toggleWishlist(e) {
    e.preventDefault();
    e.stopPropagation();

    try {
      const saved = localStorage.getItem("shopsphere-wishlist");
      const wishlist = saved ? JSON.parse(saved) : [];

      let updated;

      if (wishlist.includes(product.id)) {
        updated = wishlist.filter(id => id !== product.id);
      } else {
        updated = [...wishlist, product.id];
      }

      localStorage.setItem(
        "shopsphere-wishlist",
        JSON.stringify(updated)
      );

      setLiked(updated.includes(product.id));
    } catch {
      alert("Could not save your wishlist. Please try again.");
    }
  }

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img src={product.image} alt={product.name} />

        {product.tag && (
          <span className="tag">{product.tag}</span>
        )}

        <button
          type="button"
          className={liked ? "heart liked" : "heart"}
          aria-label={liked ? "Remove from wishlist" : "Save product"}
          aria-pressed={liked}
          onClick={toggleWishlist}
        >
          <Heart
            size={17}
            fill={liked ? "currentColor" : "none"}
          />
        </button>
      </Link>

      <div className="product-info">
        <div className="product-category">
          {product.category}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="product-name"
        >
          {product.name}
        </Link>

        <div className="rating">
          <Star size={13} fill="currentColor" />
          {product.rating}
          <span>· In stock</span>
        </div>

        <div className="product-bottom">
          <div>
            <strong>
              ₹{product.price.toLocaleString("en-IN")}
            </strong>

            {product.oldPrice && (
              <del>
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </del>
            )}
          </div>

          <button
            type="button"
            className="add-icon"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

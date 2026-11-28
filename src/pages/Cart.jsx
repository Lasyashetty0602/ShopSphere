
import { Link } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, total, changeQty, remove } = useCart();

  return (
    <main className="wrap cart-page">
      <div className="eyebrow">YOUR SELECTION</div>
      <h1>Your shopping bag.</h1>

      {!items.length ? (
        <div className="empty-cart">
          <ShoppingBag size={36} />

          <h2>Your bag is taking a little break.</h2>
          <p>Find something you'll love in our collection.</p>

          <Link to="/" className="primary-btn">
            Explore the shop <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => {
              const price = Number(item.price) || 0;
              const stock = Number(item.stock);
              const hasStockLimit = Number.isFinite(stock);
              const canIncrease =
                !hasStockLimit || item.qty < stock;

              return (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <span>{item.category}</span>
                    <b>{item.name}</b>

                    <strong>
                      ₹{price.toLocaleString("en-IN")}
                    </strong>

                    <div className="qty">
                      <button
                        type="button"
                        onClick={() =>
                          changeQty(item.id, item.qty - 1)
                        }
                        disabled={item.qty <= 1}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus size={14} />
                      </button>

                      <span>{item.qty}</span>

                      <button
                        type="button"
                        onClick={() =>
                          changeQty(item.id, item.qty + 1)
                        }
                        disabled={!canIncrease}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <small>
                      Item total: ₹
                      {(price * item.qty).toLocaleString("en-IN")}
                    </small>

                    {hasStockLimit && (
                      <small>
                        {stock > 0
                          ? `${stock} available`
                          : "Out of stock"}
                      </small>
                    )}
                  </div>

                  <button
                    type="button"
                    className="remove"
                    onClick={() => remove(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                    title="Remove item"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              );
            })}

            <Link to="/" className="continue-shopping">
              <ArrowRight size={15} />
              Continue shopping
            </Link>
          </div>

          <aside className="summary">
            <h2>Order summary</h2>

            <div>
              <span>Subtotal</span>
              <b>₹{Number(total).toLocaleString("en-IN")}</b>
            </div>

            <div>
              <span>Shipping</span>
              <b>
                {total >= 2000 ? "Free" : "Calculated at checkout"}
              </b>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{Number(total).toLocaleString("en-IN")}</strong>
            </div>

            <Link to="/checkout" className="primary-btn wide">
              Continue to checkout <ArrowRight size={16} />
            </Link>

            <p>Checkout is a frontend preview at this stage.</p>
          </aside>
        </div>
      )}
    </main>
  );
}

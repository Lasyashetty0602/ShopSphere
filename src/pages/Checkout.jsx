
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!items.length || submitting) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            customer: form,
            items: items.map((item) => ({
              productId: item.id,
              qty: Number(item.qty),
            })),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to place your order."
        );
      }

      const savedOrder = data.order;

      const order = {
        name: savedOrder.customer.name,
        email: savedOrder.customer.email,
        phone: savedOrder.customer.phone,
        address: savedOrder.customer.address,
        city: savedOrder.customer.city,
        pincode: savedOrder.customer.pincode,

        items: savedOrder.items.map((item) => ({
          ...item,
          id: item.productId,
          qty: item.quantity,
        })),

        total: savedOrder.total,
        orderDate: savedOrder.createdAt,
        orderId: savedOrder._id,
      };

      // Clear cart only after successful order creation
      clearCart();

      navigate("/order-confirmation", {
        state: order,
      });
    } catch (err) {
      setError(
        err.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!items.length) {
    return (
      <main className="wrap checkout-page">
        <ShoppingBag size={36} />

        <h1>Your bag is empty.</h1>
        <p>Add something lovely before checking out.</p>

        <Link to="/" className="primary-btn">
          Explore the shop
        </Link>
      </main>
    );
  }

  return (
    <main className="wrap checkout-page">
      <div className="eyebrow">ALMOST YOURS</div>
      <h1>Checkout.</h1>

      <p className="checkout-intro">
        A few details and your order will be ready.
      </p>

      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >
          <h2>Delivery information</h2>

          <label>
            Full name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              autoComplete="name"
              required
            />
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>

          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Your phone number"
              pattern="[0-9]{10}"
              maxLength={10}
              autoComplete="tel"
              required
            />
          </label>

          <label>
            Street address
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="House number, street, area"
              rows={3}
              autoComplete="street-address"
              required
            />
          </label>

          <div className="checkout-row">
            <label>
              City
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="City"
                autoComplete="address-level2"
                required
              />
            </label>

            <label>
              PIN code
              <input
                type="text"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="6-digit PIN"
                pattern="[0-9]{6}"
                maxLength={6}
                inputMode="numeric"
                autoComplete="postal-code"
                required
              />
            </label>
          </div>

          {error && (
            <p className="checkout-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn wide"
            disabled={submitting}
          >
            {submitting ? (
              "Placing order..."
            ) : (
              <>
                Place order <ArrowRight size={16} />
              </>
            )}
          </button>

          <p className="checkout-note">
            Your order will be saved to the ShopSphere
            database. Payment is not included yet.
          </p>
        </form>

        <aside className="checkout-summary">
          <h2>Your order</h2>

          {items.map((item) => (
            <div
              className="checkout-product"
              key={item.id}
            >
              <img src={item.image} alt={item.name} />

              <div>
                <b>{item.name}</b>
                <span>Qty: {item.qty}</span>
              </div>

              <strong>
                ₹
                {(
                  Number(item.price) * Number(item.qty)
                ).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}

          <div className="checkout-total">
            <span>Subtotal</span>
            <strong>
              ₹{Number(total).toLocaleString("en-IN")}
            </strong>
          </div>

          <div className="checkout-total">
            <span>Shipping</span>
            <strong>
              {total >= 2000
                ? "Free"
                : "To be calculated"}
            </strong>
          </div>

          <div className="checkout-grand-total">
            <span>Total</span>
            <strong>
              ₹{Number(total).toLocaleString("en-IN")}
            </strong>
          </div>

          <Link to="/cart" className="checkout-back">
            <ArrowLeft size={15} />
            Back to bag
          </Link>
        </aside>
      </div>
    </main>
  );
}

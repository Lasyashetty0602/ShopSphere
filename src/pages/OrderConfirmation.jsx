
import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
  PackageCheck,
} from "lucide-react";

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state;

  if (!order || !Array.isArray(order.items)) {
    return (
      <main className="wrap order-confirmation">
        <div className="confirmation-icon">
          <ShoppingBag size={42} />
        </div>

        <div className="eyebrow">SHOPSPHERE</div>
        <h1>No order details found.</h1>

        <p className="confirmation-message">
          Please complete checkout first to view your order
          confirmation.
        </p>

        <Link to="/cart" className="primary-btn">
          Return to bag <ArrowRight size={16} />
        </Link>
      </main>
    );
  }

  const orderTotal = Number(order.total) || 0;

  return (
    <main className="wrap order-confirmation">
      <div className="confirmation-icon">
        <CheckCircle2 size={48} />
      </div>

      <div className="eyebrow">ORDER RECEIVED</div>

      <h1>Thank you, {order.name}!</h1>

      <p className="confirmation-message">
        Your order details have been submitted successfully.
        This is a frontend preview; no real order or payment
        has been processed.
      </p>

      <div className="confirmation-card">
        <div className="confirmation-heading">
          <PackageCheck size={22} />
          <h2>Order summary</h2>
        </div>

        {order.orderId && (
          <div className="confirmation-item">
            <span>Order number</span>
            <strong>{order.orderId}</strong>
          </div>
        )}

        {order.orderDate && (
          <div className="confirmation-item">
            <span>Order date</span>
            <strong>
              {new Date(order.orderDate).toLocaleDateString("en-IN")}
            </strong>
          </div>
        )}

        {order.items.map((item) => (
          <div className="confirmation-item" key={item.id}>
            <div>
              <span>{item.name}</span>
              <small>Quantity: {item.qty}</small>
            </div>

            <strong>
              ₹
              {(Number(item.price) * Number(item.qty)).toLocaleString(
                "en-IN"
              )}
            </strong>
          </div>
        ))}

        <div className="confirmation-total">
          <span>Total</span>
          <strong>
            ₹{orderTotal.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="confirmation-delivery">
          <h3>Delivery details</h3>

          <p>{order.name}</p>
          <p>{order.email}</p>
          <p>{order.phone}</p>

          <p>
            {order.address}, {order.city} - {order.pincode}
          </p>
        </div>
      </div>

      <Link to="/" className="primary-btn">
        Continue shopping <ArrowRight size={16} />
      </Link>
    </main>
  );
}

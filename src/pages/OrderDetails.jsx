
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrder() {
      try {
        const response = await fetch(
          `http://localhost:5000/api/orders/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Could not load order."
          );
        }

        setOrder(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load order details.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrder();
  }, [id]);

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading order...</h2>;
  }

  if (error || !order) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>{error || "Order not found."}</h2>
        <button onClick={() => navigate("/admin")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const customer = order.customer || {};

  return (
    <div
      style={{
        padding: "30px",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <button
        onClick={() => navigate("/admin")}
        style={{
          padding: "10px 16px",
          border: "none",
          borderRadius: "8px",
          background: "#e2e8f0",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back to Dashboard
      </button>

      <h1>Order Details</h1>

      <p style={{ color: "#64748b" }}>
        Order ID: {order._id}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        {/* Customer details */}
        <div style={cardStyle}>
          <h2>Customer Information</h2>

          <p><strong>Name:</strong> {customer.name || "N/A"}</p>
          <p><strong>Email:</strong> {customer.email || "N/A"}</p>
          <p><strong>Phone:</strong> {customer.phone || "N/A"}</p>
        </div>

        {/* Delivery address */}
        <div style={cardStyle}>
          <h2>Delivery Address</h2>

          <p>{customer.address || "N/A"}</p>
          <p>{customer.city || "N/A"}</p>
          <p>
            <strong>Pincode:</strong> {customer.pincode || "N/A"}
          </p>
        </div>
      </div>

      {/* Products */}
      <div style={{ ...cardStyle, marginTop: "25px" }}>
        <h2>Ordered Products</h2>

        {order.items?.map((item, index) => (
          <div
            key={item._id || index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "15px",
              padding: "15px 0",
              borderBottom: "1px solid #e2e8f0",
            }}
          >
            <div>
              <strong>{item.name}</strong>
              <p style={{ color: "#64748b" }}>
                Quantity: {item.quantity}
              </p>
            </div>

            <strong>
              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
            </strong>
          </div>
        ))}

        <h2 style={{ textAlign: "right", marginTop: "25px" }}>
          Total: ₹{(order.total || 0).toLocaleString("en-IN")}
        </h2>

        <p>
          <strong>Order Status:</strong> {order.status}
        </p>

        <p>
          <strong>Order Date:</strong>{" "}
          {order.createdAt
            ? new Date(order.createdAt).toLocaleString("en-IN")
            : "N/A"}
        </p>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#ffffff",
  padding: "24px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
};

export default OrderDetails;

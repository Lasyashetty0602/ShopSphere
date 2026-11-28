
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/orders";

function getStatusStyle(status) {
  const styles = {
    Pending: {
      background: "#f3f4f6",
      color: "#374151",
    },
    Processing: {
      background: "#fef3c7",
      color: "#92400e",
    },
    Shipped: {
      background: "#dbeafe",
      color: "#1d4ed8",
    },
    Delivered: {
      background: "#dcfce7",
      color: "#166534",
    },
    Cancelled: {
      background: "#fee2e2",
      color: "#991b1b",
    },
  };

  return styles[status] || styles.Pending;
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not fetch orders.");
      }

      const data = await response.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load orders. Please check your backend.");
    } finally {
      setLoading(false);
    }
  }

  async function updateOrderStatus(orderId, newStatus) {
    try {
      const response = await fetch(
        `${API_URL}/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not update order status."
        );
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === orderId ? data.order : order
        )
      );
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to update order status.");
    }
  }

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (total, order) => total + (order.total || 0),
    0
  );

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const totalCustomers = new Set(
    orders.map((order) => order.customer?.email)
  ).size;

  return (
    <div
      style={{
        padding: "30px",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "8px" }}>
        Admin Dashboard
      </h1>

      <p style={{ color: "#64748b", marginBottom: "30px" }}>
        Manage your store and monitor customer orders.
      </p>

      {/* Dashboard statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "35px",
        }}
      >
        <DashboardCard
          title="Total Orders"
          value={totalOrders}
        />

        <DashboardCard
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString("en-IN")}`}
        />

        <DashboardCard
          title="Pending Orders"
          value={pendingOrders}
        />

        <DashboardCard
          title="Customers"
          value={totalCustomers}
        />
      </div>

      {/* Orders section */}
      <div
        style={{
          background: "#ffffff",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "15px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <h2 style={{ margin: 0 }}>
            Recent Orders
          </h2>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => navigate("/admin/products")}
              style={{
                padding: "12px 18px",
                background: "#0f766e",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Manage Products
            </button>

            <button
              onClick={() => navigate("/admin/products/add")}
              style={{
                padding: "12px 18px",
                background: "#2563eb",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              + Add Product
            </button>
          </div>
        </div>

        {loading ? (
          <p>Loading orders...</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "850px",
            }}
          >
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={tableHeader}>Customer</th>
                <th style={tableHeader}>Product</th>
                <th style={tableHeader}>Total</th>
                <th style={tableHeader}>Date</th>
                <th style={tableHeader}>Status</th>
                <th style={tableHeader}>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td style={tableCell}>
                    {order.customer?.name || "N/A"}
                  </td>

                  <td style={tableCell}>
                    {order.items
                      ?.map((item) => item.name)
                      .join(", ") || "N/A"}
                  </td>

                  <td style={tableCell}>
                    ₹{(order.total || 0).toLocaleString("en-IN")}
                  </td>

                  <td style={tableCell}>
                    {order.createdAt
                      ? new Date(
                          order.createdAt
                        ).toLocaleDateString("en-IN")
                      : "N/A"}
                  </td>

                  <td style={tableCell}>
                    <select
                      value={order.status}
                      onChange={(event) =>
                        updateOrderStatus(
                          order._id,
                          event.target.value
                        )
                      }
                      style={{
                        padding: "7px 12px",
                        borderRadius: "20px",
                        border: "none",
                        fontWeight: "600",
                        cursor: "pointer",
                        ...getStatusStyle(order.status),
                      }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td style={tableCell}>
                    <button
                      onClick={() =>
                        navigate(`/admin/orders/${order._id}`)
                      }
                      style={{
                        padding: "8px 14px",
                        background: "#2563eb",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function DashboardCard({ title, value }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <p style={{ color: "#64748b", marginBottom: "10px" }}>
        {title}
      </p>

      <h2 style={{ fontSize: "28px", margin: 0 }}>
        {value}
      </h2>
    </div>
  );
}

const tableHeader = {
  padding: "14px",
  textAlign: "left",
  fontSize: "14px",
  color: "#475569",
};

const tableCell = {
  padding: "14px",
  borderBottom: "1px solid #e2e8f0",
  fontSize: "14px",
};

export default AdminDashboard;

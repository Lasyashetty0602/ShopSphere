
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Unable to load products. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product._id !== id)
      );

      alert("Product deleted successfully!");
    } catch (err) {
      alert("Unable to delete product. Please try again.");
    }
  };

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading products...</h2>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Product Management</h1>
          <p style={styles.subtitle}>Manage your store products</p>
        </div>

        <button
          style={styles.addButton}
          onClick={() => navigate("/admin/products/add")}
        >
          + Add Product
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.summary}>
        Total Products: <strong>{products.length}</strong>
      </div>

      {products.length === 0 && !error ? (
        <div style={styles.empty}>
          <h3>No products found</h3>
          <p>Add your first product to get started.</p>
        </div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Product</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Price</th>
                <th style={styles.th}>Stock</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td style={styles.td}>
                    <div style={styles.productInfo}>
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          style={styles.image}
                        />
                      )}
                      <strong>{product.name}</strong>
                    </div>
                  </td>

                  <td style={styles.td}>{product.category}</td>

                  <td style={styles.td}>
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </td>

                  <td style={styles.td}>{product.stock}</td>

                  <td style={styles.td}>
                    <button
                      style={styles.editButton}
                      onClick={() =>
                        navigate(`/admin/products/edit/${product._id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      style={styles.deleteButton}
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
    minHeight: "70vh",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "25px",
  },
  title: {
    margin: 0,
    fontSize: "30px",
    color: "#222",
  },
  subtitle: {
    color: "#777",
    marginTop: "8px",
  },
  addButton: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
  summary: {
    background: "#f3f4f6",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  tableWrapper: {
    overflowX: "auto",
    background: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "700px",
  },
  th: {
    background: "#f9fafb",
    padding: "15px",
    textAlign: "left",
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "15px",
    borderBottom: "1px solid #eee",
  },
  productInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  image: {
    width: "45px",
    height: "45px",
    objectFit: "cover",
    borderRadius: "6px",
  },
  editButton: {
    background: "#e0f2fe",
    color: "#0369a1",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "8px",
  },
  deleteButton: {
    background: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    padding: "50px",
    background: "#f9fafb",
    borderRadius: "8px",
  },
  error: {
    color: "red",
    padding: "10px",
  },
};

export default AdminProducts;

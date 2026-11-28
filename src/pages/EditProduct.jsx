
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:5000/api/products";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load existing product
  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Could not load product."
          );
        }

        setFormData({
          name: data.name || "",
          description: data.description || "",
          price: data.price ?? "",
          category: data.category || "",
          image: data.image || "",
          stock: data.stock ?? "",
        });
      } catch (err) {
        console.error(err);
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: Number(formData.stock),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not update product."
        );
      }

      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to update product.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading product...</h2>;
  }

  if (error) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>{error}</h2>
        <button onClick={() => navigate("/admin")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "30px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#ffffff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          style={{
            padding: "10px 16px",
            border: "none",
            borderRadius: "6px",
            background: "#e2e8f0",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          ← Back to Products
        </button>

        <h1 style={{ marginBottom: "25px" }}>
          Edit Product
        </h1>

        <form onSubmit={handleSubmit}>
          <FormField
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <FormField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            textarea
          />

          <FormField
            label="Price (₹)"
            name="price"
            value={formData.price}
            onChange={handleChange}
            type="number"
            required
          />

          <FormField
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <FormField
            label="Image URL"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <FormField
            label="Stock Quantity"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            type="number"
            required
          />

          <button
            type="submit"
            disabled={saving}
            style={{
              width: "100%",
              padding: "14px",
              background: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: saving ? "not-allowed" : "pointer",
              marginTop: "10px",
            }}
          >
            {saving ? "Saving Changes..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  textarea = false,
}) {
  const commonStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
    marginTop: "8px",
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <label
        htmlFor={name}
        style={{
          display: "block",
          fontWeight: "600",
          color: "#334155",
        }}
      >
        {label}
      </label>

      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={4}
          style={commonStyle}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          min={type === "number" ? "0" : undefined}
          step={name === "price" ? "0.01" : "1"}
          style={commonStyle}
        />
      )}
    </div>
  );
}

export default EditProduct;

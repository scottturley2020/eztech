import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Subscriptions() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Example products (replace with your real subscription data if needed)
  const subscriptions = [
    {
      id: "sub-basic",
      name: "EZTech Basic Streaming Plan",
      description: "Access to standard content library (SD).",
      price: 9.99,
    },
    {
      id: "sub-plus",
      name: "EZTech Plus Streaming Plan",
      description: "HD streaming with expanded catalog.",
      price: 14.99,
    },
    {
      id: "sub-premium",
      name: "EZTech Premium Streaming Plan",
      description: "4K streaming + premium channels bundle.",
      price: 19.99,
    },
  ];

  const handleAddToCart = (item) => {
    addToCart({ id: item.id, name: item.name, price: item.price });
  };

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1>Subscriptions</h1>
      <p>Select a subscription plan and add it to your cart.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16,
          marginTop: 16,
        }}
      >
        {subscriptions.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              border: "1px solid #ddd",
              borderRadius: 10,
              padding: 16,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <h3 style={{ marginTop: 0 }}>{item.name}</h3>
            <p style={{ margin: "8px 0 12px 0" }}>{item.description}</p>

            <p style={{ fontWeight: 700, marginBottom: 12 }}>
              ${item.price.toFixed(2)} / month
            </p>

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => handleAddToCart(item)}>Add to Cart</button>

              <button
                onClick={() => {
                  handleAddToCart(item);
                  navigate("/cart");
                }}
              >
                Add & View Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => navigate("/cart")}>Go to Cart</button>
      </div>
    </div>
  );
}

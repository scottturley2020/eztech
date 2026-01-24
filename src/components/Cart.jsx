import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQty } = useCart();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        <>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "white",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <thead>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <th style={{ textAlign: "left", padding: 12 }}>Item</th>
                <th style={{ textAlign: "center", padding: 12 }}>Qty</th>
                <th style={{ textAlign: "right", padding: 12 }}>Price</th>
                <th style={{ textAlign: "right", padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: 12 }}>{item.name}</td>

                  <td style={{ padding: 12, textAlign: "center" }}>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) =>
                        updateQty(item.id, Number(e.target.value))
                      }
                      style={{ width: 70 }}
                    />
                  </td>

                  <td style={{ padding: 12, textAlign: "right" }}>
                    ${(item.price * item.qty).toFixed(2)}
                  </td>

                  <td style={{ padding: 12, textAlign: "right" }}>
                    <button onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals + Checkout */}
          <div
            style={{
              marginTop: 16,
              padding: 16,
              background: "white",
              borderRadius: 8,
              border: "1px solid #ddd",
              display: "grid",
              gap: 8,
              maxWidth: 420,
              marginLeft: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700,
                borderTop: "1px solid #eee",
                paddingTop: 8,
                marginTop: 8,
              }}
            >
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {/* Requirement: Checkout button after cart */}
            <button style={{ marginTop: 12 }} onClick={() => navigate("/credit-card")}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

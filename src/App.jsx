// src/App.jsx
import { useEffect, useMemo, useState } from "react";
import NavBar from "./components/NavBar.jsx";
import Subscriptions from "./components/Subscriptions.jsx";
import Cart from "./components/Cart.jsx";

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Popup state (subscription limit)
  const [popupMessage, setPopupMessage] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Load cart once
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCartItems(JSON.parse(stored));
  }, []);

  // Save cart on change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Determine if any subscription is already in cart
  const subscriptionInCart = useMemo(() => {
    return cartItems.some((item) => item.type === "subscription");
  }, [cartItems]);

  const openPopup = (message) => {
    setPopupMessage(message);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setPopupMessage("");
  };

  // Close popup with ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closePopup();
    };
    if (isPopupOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPopupOpen]);

  // Add to cart with one-subscription rule
  const handleAddToCart = (product) => {
    const isSubscription = product.type === "subscription";

    if (isSubscription && subscriptionInCart) {
      openPopup("Only one subscription can be added at a time.");
      return;
    }

    setCartItems((prev) => {
      const found = prev.find((x) => x.id === product.id);

      // If already in cart:
      if (found) {
        // Accessories can increase quantity
        if (!isSubscription) {
          return prev.map((x) =>
            x.id === product.id ? { ...x, qty: (x.qty ?? 1) + 1 } : x
          );
        }
        // Subscription stays at qty 1
        return prev;
      }

      // New item
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Remove item
  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((x) => x.id !== id));
  };

  // Update qty
  const handleUpdateQty = (id, newQty) => {
    setCartItems((prev) =>
      prev
        .map((x) => {
          if (x.id !== id) return x;
          if (x.type === "subscription") return x; // keep qty fixed at 1
          return { ...x, qty: newQty };
        })
        .filter((x) => (x.qty ?? 1) > 0)
    );
  };

  // Cart count for NavBar
  const cartCount = cartItems.reduce((sum, x) => sum + (x.qty ?? 1), 0);

  // Total price
  const totalPrice = cartItems.reduce(
    (sum, x) => sum + (Number(x.price) || 0) * (x.qty ?? 1),
    0
  );

  return (
    <div>
      <NavBar cartCount={cartCount} />

      {/* Two-column layout: left content + right cart */}
      <main className="app-layout">
        <div className="app-main">
          <Subscriptions onAddToCart={handleAddToCart} />
        </div>

        <aside className="app-cart">
          <Cart
            items={cartItems}
            onRemove={handleRemoveItem}
            onUpdateQty={handleUpdateQty}
            totalPrice={totalPrice}
          />
        </aside>
      </main>

      {/* POPUP MODAL (subscription limit) */}
      {isPopupOpen ? (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closePopup}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Subscription Limit</h3>
            <p className="modal-message">{popupMessage}</p>
            <div className="modal-actions">
              <button className="btn" type="button" onClick={closePopup}>
                OK
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;








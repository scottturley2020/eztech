// src/components/Cart.jsx
import { useRef } from "react";

function Cart({ items, onRemove, onUpdateQty, totalPrice }) {
  const cartItems = Array.isArray(items) ? items : [];
  const listRef = useRef(null);

  const formatMoney = (n) => (Number(n) || 0).toFixed(2);

  // Summary calculations (REQUIRED BY ASSIGNMENT)
  const totalItemCount = cartItems.reduce(
    (sum, item) => sum + (item.qty ?? 1),
    0
  );

  const subscriptionCount = cartItems.filter(
    (item) => item.type === "subscription"
  ).length;

  const accessoryCount = cartItems.filter(
    (item) => item.type === "accessory"
  ).reduce((sum, item) => sum + (item.qty ?? 1), 0);

  const dec = (item) => {
    if (item.type === "subscription") return;
    onUpdateQty(item.id, (item.qty ?? 1) - 1);
  };

  const inc = (item) => {
    if (item.type === "subscription") return;
    onUpdateQty(item.id, (item.qty ?? 1) + 1);
  };

  const scrollToCartList = () => {
    if (listRef.current) {
      listRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="panel" id="cart">
      <header
        className="panel-header"
        onClick={scrollToCartList}
        style={{ cursor: "pointer" }}
        title="Click to jump to cart items"
      >
        <h1 className="panel-title">Your Cart</h1>
        <p className="panel-subtitle">
          Review items, adjust quantities, remove products, and view your total.
        </p>
      </header>

      {/* -------- CART SUMMARY (REQUIRED) -------- */}
      <div className="cart-summary">
        <strong>Cart Summary</strong>
        <p className="muted">
          {totalItemCount === 0
            ? "Your cart is currently empty."
            : `You have ${subscriptionCount} subscription${
                subscriptionCount !== 1 ? "s" : ""
              } and ${accessoryCount} accessory item${
                accessoryCount !== 1 ? "s" : ""
              } in your cart.`}
        </p>
      </div>

      {/* Anchor target for scrolling */}
      <div ref={listRef} />

      {cartItems.length === 0 ? (
        <p className="muted">
          Add a subscription or accessories to begin shopping.
        </p>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => {
              const qty = Number(item.qty) || 1;
              const price = Number(item.price) || 0;
              const subtotal = price * qty;
              const isSub = item.type === "subscription";

              return (
                <div className="cart-item-row" key={String(item.id)}>
                  <div className="cart-item-left">
                    {item.img ? (
                      <img
                        className="cart-item-img"
                        src={item.img}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://upload.wikimedia.org/wikipedia/commons/3/3f/Placeholder_view_vector.svg";
                        }}
                      />
                    ) : null}

                    <div>
                      <div className="cart-item-name">{item.name}</div>
                      <div className="muted">
                        {isSub ? "Subscription (limit 1)" : "Accessory"}
                      </div>
                      <div className="muted">${formatMoney(price)} each</div>
                    </div>
                  </div>

                  <div className="cart-item-right">
                    <div className="qty-controls">
                      <button
                        className="btn btn-small"
                        type="button"
                        onClick={() => dec(item)}
                        disabled={isSub}
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        -
                      </button>

                      <span className="qty-value">
                        {isSub ? 1 : qty}
                      </span>

                      <button
                        className="btn btn-small"
                        type="button"
                        onClick={() => inc(item)}
                        disabled={isSub}
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-subtotal">
                      ${formatMoney(subtotal)}
                    </div>

                    <button
                      className="btn btn-danger btn-small"
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>${formatMoney(totalPrice)}</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;




import React from "react";

const STORAGE_KEY = "eztech_saved_card";

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function isValidCardFormat(value) {
  return /^\d{4} \d{4} \d{4} \d{4}$/.test(value);
}

export default function CreditCard() {
  const [cardholder, setCardholder] = React.useState("");
  const [cardNumber, setCardNumber] = React.useState("");
  const [expiry, setExpiry] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [showThankYou, setShowThankYou] = React.useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setMessage("");

    if (!cardholder.trim()) return setMessage("Cardholder name is required.");

    if (!isValidCardFormat(cardNumber)) {
      return setMessage("Card number must match: 1234 5678 9012 3456");
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      return setMessage("Expiry must match MM/YY (example: 08/28)");
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cardholder,
        cardNumber,
        expiry,
        savedAt: new Date().toISOString(),
      })
    );

    // Show popup
    setShowThankYou(true);

    // Clear form
    setCardholder("");
    setCardNumber("");
    setExpiry("");
  };

  return (
    <div style={{ padding: 20, maxWidth: 720, margin: "0 auto" }}>
      <h1>Credit Card Management</h1>
      <p>Enter your card details to complete checkout.</p>

      <form onSubmit={handleSave} style={{ display: "grid", gap: 12 }}>
        <label>
          Cardholder Name
          <input
            value={cardholder}
            onChange={(e) => setCardholder(e.target.value)}
            placeholder="John Doe"
          />
        </label>

        <label>
          Card Number
          <input
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            placeholder="1234 5678 9012 3456"
            inputMode="numeric"
          />
        </label>

        <label>
          Expiry (MM/YY)
          <input
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            placeholder="08/28"
          />
        </label>

        <button type="submit">Save Card</button>

        {message && <p style={{ color: "red" }}>{message}</p>}
      </form>

      {/* ===== THANK YOU POPUP MODAL ===== */}
      {showThankYou && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h2>Your credit card has been saved.</h2>
            <p>Thank you for your purchase!</p>

            <button
              style={styles.closeButton}
              onClick={() => setShowThankYou(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== Modal Styles ===== */
const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  modal: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "90%",
    maxWidth: "400px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  closeButton: {
    marginTop: "15px",
    padding: "10px 16px",
    cursor: "pointer",
  },
};

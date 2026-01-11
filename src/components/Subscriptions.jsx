// src/components/Subscriptions.jsx

import list from "../data/Data.js";
/*
  If your file is NOT in src/data/Data.js and is instead in src/data.js,
  replace the import above with:
  import list from "../data.js";
*/

function Subscriptions({ onAddToCart }) {
  const items = Array.isArray(list) ? list : [];

  // Subscriptions in your data are identified by "Subscription" in the service name
  const isSubscription = (item) =>
    String(item.service ?? "").toLowerCase().includes("subscription");

  // Convert Data.js item shape to what App.jsx expects: { id, name, price, type }
  const toCartProduct = (item) => ({
    id: item.id,
    name: item.service,
    price: Number(item.price) || 0,
    type: isSubscription(item) ? "subscription" : "accessory",
    img: item.img,
    serviceInfo: item.serviceInfo,
  });

  const subscriptions = items.filter(isSubscription);
  const accessories = items.filter((i) => !isSubscription(i));

  return (
    <section className="panel">
      <header className="panel-header">
        <h1 className="panel-title">Subscriptions</h1>
        <p className="panel-subtitle">
          Add one subscription plan and any number of EZTech accessories.
        </p>
      </header>

      {/* Subscription Plans */}
      <div className="section-block">
        <h2 className="section-title">Subscription Plans</h2>

        <div className="grid">
          {subscriptions.map((item) => {
            const p = toCartProduct(item);
            return (
              <article key={p.id} className="card">
                <div className="card-body">
                  <h3 className="card-title">{p.name}</h3>
                  <p className="card-desc">{item.serviceInfo}</p>
                  <p className="card-price">${p.price.toFixed(2)}</p>
                  {item.img ? (
                    <img className="card-img" src={item.img} alt={p.name} />
                  ) : null}
                </div>

                <div className="card-actions">
                  <button
                    className="btn"
                    type="button"
                    onClick={() => onAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* EZTech Accessories */}
      <div className="section-block">
        <h2 className="section-title">EZTech Accessories</h2>
        <p className="muted">
          Accessories (shirts, phone cases, etc.) can be added multiple times.
        </p>

        <div className="grid">
          {accessories.map((item) => {
            const p = toCartProduct(item);
            return (
              <article key={p.id} className="card">
                <div className="card-body">
                  <h3 className="card-title">{p.name}</h3>
                  <p className="card-desc">{item.serviceInfo}</p>
                  <p className="card-price">${p.price.toFixed(2)}</p>
                  {item.img ? (
                    <img className="card-img" src={item.img} alt={p.name} />
                  ) : null}
                </div>

                <div className="card-actions">
                  <button
                    className="btn"
                    type="button"
                    onClick={() => onAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Subscriptions;




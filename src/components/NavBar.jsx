function NavBar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="navbar-logo">EZTech</h2>
        <span className="navbar-section">Subscriptions</span>
      </div>

      <div className="navbar-right">
        {/* Cart anchor jumps to Cart section */}
        <a
          className="cart-indicator"
          href="#cart"
          aria-label={`Go to cart with ${cartCount} items`}
        >
          {/* Shopping Cart Icon */}
          <svg
            className="cart-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>

          <span className="cart-text">Cart</span>
          <span className="cart-badge">{cartCount}</span>
        </a>
      </div>
    </nav>
  );
}

export default NavBar;

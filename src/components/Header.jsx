
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingBag, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Header({ search, setSearch }) {
  const { count } = useCart();

  return (
    <header className="header">
      <div className="topline">
        A little something good, delivered to you.
        <span>Free shipping on orders over ₹2,000</span>
      </div>

      <div className="nav wrap">
        <Link className="brand" to="/">
          shop<span>sphere.</span>
        </Link>

        <nav>
          <NavLink to="/">Home</NavLink>
          <a href="/#shop">Shop</a>
          <a href="/#about">Our story</a>
        </nav>

        <div className="nav-actions">
          <label className="nav-search">
            <Search size={17} />

            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products"
            />
          </label>

          <Link
            className="wishlist-header"
            to="/wishlist"
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Heart size={20} />
          </Link>

          <Link
            className="bag"
            to="/cart"
            aria-label="Shopping cart"
          >
            <ShoppingBag size={20} />
            <b>{count}</b>
          </Link>

          <Link className="login-link" to="/login">
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}

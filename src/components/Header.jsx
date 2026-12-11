
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  return (
    <header className="header">
      <Link to="/" className="logo">
        ShopEasy
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <Link to="/orders">My Orders</Link>

        {isAuthenticated ? (
          <Link to="/logout">Logout</Link>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;

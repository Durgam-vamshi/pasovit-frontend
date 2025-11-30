import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();

  const count = items.reduce((t, i) => t + i.quantity, 0);

  return (
    <nav className="bg-white shadow sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">CLOTHIFY</Link>

        <div className="flex gap-4 items-center">
          <NavLink to="/" className="text-sm">Home</NavLink>

          {user && (
            <NavLink to="/orders" className="text-sm">Orders</NavLink>
          )}

          <NavLink to="/cart" className="relative text-sm">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs px-1.5 rounded-full">
                {count}
              </span>
            )}
          </NavLink>

          {user ? (
            <>
              <span className="text-sm">{user.name}</span>
              <button
                onClick={logout}
                className="border rounded px-3 py-1 text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="text-sm border px-3 py-1 rounded">
                Login
              </NavLink>
              <NavLink to="/register" className="text-sm bg-blue-600 text-white px-3 py-1 rounded">
                Sign Up
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

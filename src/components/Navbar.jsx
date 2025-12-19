import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          ShopEase
        </Link>

        <div className="flex gap-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-indigo-600 font-semibold" : "text-gray-600"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className="relative text-gray-600"
          >
            Cart
            <span className="ml-1 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

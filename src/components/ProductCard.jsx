import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition p-4 flex flex-col">
      
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 w-full object-cover rounded mb-3"
      />

      <h3 className="font-semibold text-lg mb-1">
        {product.title}
      </h3>

      <p className="text-gray-500 text-sm mb-2 line-clamp-2">
        {product.description}
      </p>

      <div className="flex justify-between items-center mb-3">
        <span className="font-bold text-indigo-600">
          ₹{product.price}
        </span>
        <span className="text-sm text-yellow-500">
          ⭐ {product.rating}
        </span>
      </div>

      <div className="mt-auto flex gap-2">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 text-center border border-indigo-600 text-indigo-600 py-2 rounded hover:bg-indigo-50"
        >
          Details
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

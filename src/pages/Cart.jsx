import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  if (cart.length === 0) {
    return <p className="text-center mt-10 text-gray-500">Your cart is empty</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cart.map(item => (
        <div
          key={item.id}
          className="bg-white shadow rounded p-4 mb-3 flex justify-between items-center"
        >
          <p className="font-medium">{item.title}</p>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500 hover:underline"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}


export default Cart;

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, total, updateQuantity, removeItem, clearCart, cartLoading } = useCart();
  const navigate = useNavigate();

  console.log("CartPage items:", items);

  if (items.length === 0)
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link to="/" className="text-blue-600 underline mt-2 block">
          Continue Shopping
        </Link>
      </div>
    );


  if (cartLoading) return <p>Loading cart...</p>;

  if (!cartLoading && items.length === 0)
    return <p>No items to checkout</p>;



  return (
    <div className="max-w-4xl mx-auto px-4 py-6 grid md:grid-cols-[2fr_1fr] gap-6">
      <div>
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-sm rounded p-4 mb-3 flex gap-4"
          >
            <img
              src={item.product.imageUrl}
              className="w-24 h-24 object-cover rounded"
              alt=""
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.product.name}</h3>
              <p className="text-sm">Size: {item.size}</p>

              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() =>
                    updateQuantity(item._id || index, item.quantity - 1)
                  }
                  className="border px-2 rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    updateQuantity(item._id || index, item.quantity + 1)
                  }
                  className="border px-2 rounded"
                >
                  +
                </button>

                <button
                  onClick={() => removeItem(item._id || index)}
                  className="text-red-600 text-xs ml-3"
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="font-bold">₹{item.quantity * item.product.price}</div>
          </div>
        ))}
      </div>

      <div className="bg-white shadow-sm rounded p-4 h-fit">
        <h2 className="font-semibold mb-3 text-lg">Summary</h2>
        <p className="flex justify-between font-semibold">
          <span>Total</span> <span>₹{total}</span>
        </p>

        <button
          onClick={() => navigate("/checkout")}
          className="w-full bg-blue-600 text-white mt-4 py-2 rounded"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [guestEmail, setGuestEmail] = useState(""); 

  console.log(" CheckoutPage items:", items);
console.log("CheckoutPage total:", total);
console.log("GuestID:", localStorage.getItem("guestId"));



  if (items.length === 0)
    return <p className="text-center mt-10">No items to checkout</p>;




  const placeOrder = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("authToken");

      const guestId = localStorage.getItem("guestId");

      const res = await api.post(
        "/orders/checkout",
        { address, guestId, email: user ? undefined : guestEmail },
        {
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {}
        }
      );

      clearCart();
      alert("Order placed successfully! Order ID: " + res.data.order._id);
      navigate("/orders");
    } catch (err) {
      alert(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-xl font-bold mb-4">Checkout</h1>

      {!user && (
        <p className="text-xs text-red-500 mb-2">
          You are checking out as guest. (Allowed for assignment)
        </p>
      )}


      {!user && (
        <input
          className="w-full border p-2 rounded mb-3 text-sm"
          placeholder="Email for order confirmation"
          type="email"
          value={guestEmail}
          onChange={(e) => setGuestEmail(e.target.value)}
          required
        />
      )}

      <textarea
        className="border w-full p-2 rounded text-sm"
        rows="3"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <div className="bg-white rounded shadow-sm p-4 mt-4">
        <h2 className="font-semibold mb-2 text-sm">Order Summary</h2>
        {items.map((i, idx) => (
          <div key={idx} className="flex justify-between text-sm mb-1">
            <span>
              {i.product.name} ({i.size}) x {i.quantity}
            </span>
            <span>₹{i.product.price * i.quantity}</span>
          </div>
        ))}

        <p className="font-bold mt-3">Total: ₹{total}</p>
      </div>

      <button
        disabled={loading}
        onClick={placeOrder}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
      >
        {loading ? "Placing..." : "Place Order"}
      </button>
    </div>
  );
}

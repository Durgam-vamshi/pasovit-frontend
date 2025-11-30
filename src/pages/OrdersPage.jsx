import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;

    api.get("/orders/my").then((res) => setOrders(res.data)

  );
    
  }, [user]);

  
  if (!user) return <p className="text-center mt-10">Login to view orders</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-xl font-bold mb-4">My Orders</h1>
{console.log(orders , "orders from backend")}
      {(!orders || orders.length === 0) && <p>No orders yet.</p>}


      <div className="space-y-3">
        {orders?.map((o) => (
          <div key={o._id} className="bg-white p-4 rounded shadow-sm">
            <p className="font-semibold">Order ID: {o._id}</p>
            <p className="text-xs text-gray-500 mb-3">
              {new Date(o.createdAt).toLocaleString()}
            </p>

            {o.items?.map((i, idx) => (
              <p key={idx} className="text-sm">
                {i.product?.name || "Deleted Product"} ({i.size}) x {i.quantity}
              </p>
            ))}

            <p className="font-bold mt-2">Total: ₹{o.totalPrice}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

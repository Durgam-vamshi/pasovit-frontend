
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";
import { useCart } from "../context/CartContext";

export default function ProductDetailPage() {
  const { id : productId } = useParams(); 
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await api.get(`/products/${productId}`);
        setProduct(res.data); 
      } catch (err) {
        console.error("Product fetch error:", err);
        setError("Product not found");
      }
    }

    fetchProduct();
  }, [productId]);

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  if (!product)
    return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-6">
      <img src={product.imageUrl} className="rounded-lg w-full" alt={product.name} />

      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-gray-600 mt-2">{product.description}</p>
        <p className="text-xl font-bold mt-3">₹{product.price}</p>

        <div className="mt-4">
          <p className="text-sm mb-2 font-medium">Select Size</p>
          <div className="flex gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`border px-3 py-1 rounded transition ${
                  size === s
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            if (!size) {
              alert("Please select a size before adding to cart.");
              return;
            }
            addToCart(product, size);
          }}
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

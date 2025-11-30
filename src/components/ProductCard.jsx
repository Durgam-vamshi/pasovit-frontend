

import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
    console.log(product, "Products"
    )
    return (
        <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition">
            <img
                src={product.imageUrl}
                className="h-56 w-full object-cover"
                alt={product.name}
            />
            <div className="p-4">
                <h2 className="font-semibold">{product.name}</h2>
                <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
                <div className="flex justify-between mt-3">
                    <span className="font-bold">₹{product.price}</span>
                    {console.log(product.productId, "productid")}
                    <Link to={`/products/${product._id
                        }`} className="text-blue-600 text-sm">
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
}

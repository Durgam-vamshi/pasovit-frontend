import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import api from "../api/client";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

const LOCAL = "guestCart";

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
const [cartLoading, setCartLoading] = useState(true);


  useEffect(() => {
  console.log(" Cart Provider Mounted");
}, []);

useEffect(() => {
  console.log("Cart Items Updated:", items);
}, [items]);

useEffect(() => {
  console.log("Auth User Changed:", user);
}, [user]);

useEffect(() => {
  if (user) {
    api.get("/cart")
      .then((res) => setItems(res.data.items))
      .catch(() => setItems([]))
      .finally(() => setCartLoading(false));
  } else {
    const c = JSON.parse(localStorage.getItem(LOCAL)) || [];
    setItems(c);
    setCartLoading(false);
  }
}, [user]);





useEffect(() => {
    if (user) {
        const localItems = JSON.parse(localStorage.getItem(LOCAL)) || [];

        
        api.get("/cart")
            .then(res => {
                
                if (localItems.length > 0) {
                    console.log("Merging guest cart to user cart...");
                    const mergePromises = localItems.map(item =>
                        api.post("/cart/add", {
                            productId: item.product._id,
                            size: item.size,
                            quantity: item.quantity
                        })
                    );
                    
                    Promise.all(mergePromises)
                        .then(() => api.get("/cart"))
                        .then(finalRes => {
                            setItems(finalRes.data.items);
                            localStorage.removeItem(LOCAL); 
                        });
                } else {
                    
                    setItems(res.data.items);
                }
            })
            .catch(() => setItems([]));

    } else {
       
        const c = JSON.parse(localStorage.getItem(LOCAL)) || [];
        setItems(c);
    }
}, [user]);


  useEffect(() => {
    if (!user) localStorage.setItem(LOCAL, JSON.stringify(items));
  }, [items]);



  useEffect(() => {
  if (!localStorage.getItem("guestId")) {
    localStorage.setItem("guestId", crypto.randomUUID());
  }
}, []);

  const addToCart = async (product, size, quantity = 1) => {
    if (!size) return alert("Select size");

    if (user) {
      const res = await api.post("/cart/add", {
        productId: product._id,
        size,
        quantity,
      });
      setItems(res.data.items);
    } else {
      setItems((prev) => {
        const exist = prev.find(
          (i) => i.product._id === product._id && i.size === size
        );
        if (exist)
          return prev.map((i) =>
            i.product._id === product._id && i.size === size
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        return [...prev, { product, size, quantity }];
      });
    }
  };

  const updateQuantity = async (idOrIndex, quantity) => {
    if (quantity < 1) return;

    if (user) {
      const res = await api.put(`/cart/${idOrIndex}`, { quantity });
      setItems(res.data.items);
    } else {
      setItems((prev) =>
        prev.map((i, idx) =>
          idx === idOrIndex ? { ...i, quantity } : i
        )
      );
    }
  };

  const removeItem = async (idOrIndex) => {
    if (user) {
      const res = await api.delete(`/cart/${idOrIndex}`);
      setItems(res.data.items);
    } else {
      setItems((prev) => prev.filter((_, idx) => idx !== idOrIndex));
    }
  };

  const clearCart = () => setItems([]);
  const total = items.reduce(
    (t, i) => t + i.quantity * i.product.price,
    0
  );

  return (
    <CartContext.Provider
      value={{items, total, addToCart, updateQuantity, removeItem, clearCart, cartLoading
       }}
    >
      {children}
    </CartContext.Provider>
  );
}

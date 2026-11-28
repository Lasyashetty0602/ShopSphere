
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() =>
    JSON.parse(localStorage.getItem("shopsphere-cart") || "[]")
  );

  useEffect(() => {
    localStorage.setItem(
      "shopsphere-cart",
      JSON.stringify(items)
    );
  }, [items]);

  const addToCart = (product) => {
    setItems((current) => {
      const found = current.find(
        (item) => item.id === product.id
      );

      return found
        ? current.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        : [...current, { ...product, qty: 1 }];
    });
  };

  const changeQty = (id, qty) => {
    setItems((current) =>
      qty < 1
        ? current.filter((item) => item.id !== id)
        : current.map((item) =>
            item.id === id ? { ...item, qty } : item
          )
    );
  };

  const remove = (id) => {
    setItems((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  // Clear the cart after a successful order
  const clearCart = () => {
    setItems([]);
  };

  const count = items.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        changeQty,
        remove,
        clearCart,
        count,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

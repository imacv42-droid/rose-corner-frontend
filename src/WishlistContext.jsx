import { createContext, useContext, useEffect, useState } from "react";
import "./wishlist.css";

const KEY = "rose-corner-wishlist";
const WishlistCtx = createContext(null);

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(loadItems);

  // save to browser every time the list changes
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage full or blocked: wishlist still works for this visit */
    }
  }, [items]);

  const has = (id) => items.some((i) => i.id === id);

  const toggle = (item) =>
    setItems((prev) =>
      prev.some((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    );

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const clear = () => setItems([]);

  return (
    <WishlistCtx.Provider value={{ items, has, toggle, remove, clear }}>
      {children}
    </WishlistCtx.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistCtx);
}

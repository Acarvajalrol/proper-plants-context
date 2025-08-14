import { useContext, createContext, useState } from "react";
// import PLANTS from "./data";

const ThemeContext = createContext();

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (plant) => {
    const inCart = cart.find((item) => item.id === plant.id);
    if (!inCart) {
      const item = { ...plant, quantity: 1 };
      setCart([...cart, item]);
    } else {
      setCart(
        cart.map((item) =>
          item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    }
  };
  // console.log(addToCart());
  const increment = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrement = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <ThemeContext.Provider value={{ cart, addToCart, increment, decrement }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useThemeContext = () => useContext(ThemeContext);

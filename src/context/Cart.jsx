import { createContext, useState } from "react";

const CartContext = createContext(null);

function CartProvider({ children }) {
    const [items, setItems] = useState([]);

    return (
        <CartContext.Provider value={{ items, setItems }}>
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;
export { CartContext }; // Optional, if you want to use CartContext elsewhere

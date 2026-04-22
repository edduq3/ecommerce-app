import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addProduct = (product) => {
        setCart((prevCart) => [...prevCart, product]);
    };

    const removeProduct = (indexToRemove) => {
        setCart((prevCart) =>
            prevCart.filter((_, index) => index !== indexToRemove)
        );
    };

    return (
        <CartContext.Provider value={{ cart, addProduct, removeProduct }}>
            {children}
        </CartContext.Provider>
    );
};
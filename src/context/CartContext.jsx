import { createContext, useState, useContext } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    // Inquiry Cart State: [{ product: {_id, name, ...}, variants: [{ colorName: "Red", quantity: 10 }] }]
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product, variantSelection) => {
        // variantSelection: [{ colorName, quantity }]
        setCartItems(prev => {
            // Check if product already in cart
            const existingItemIndex = prev.findIndex(item => item.product._id === product._id);
            if (existingItemIndex > -1) {
                // Merge quantities logic could be complex. For now, replace or append?
                // Usually bulk order grids replace key. 
                // Let's simplisticly replace for now, or careful merge.
                // We'll replace the variant selection for that product.
                const newCart = [...prev];
                newCart[existingItemIndex] = { product, variants: variantSelection };
                return newCart;
            } else {
                return [...prev, { product, variants: variantSelection }];
            }
        });
    };

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.filter(item => item.product._id !== productId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);

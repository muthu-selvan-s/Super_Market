
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("supermarketCart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Save cart whenever it changes
    useEffect(() => {
        localStorage.setItem(
            "supermarketCart",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    // Add product to cart
    const addToCart = (product, quantity = 1) => {

        setCartItems((previousItems) => {

            const existingProduct = previousItems.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return previousItems.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + quantity
                        }
                        : item
                );
            }

            return [
                ...previousItems,
                {
                    ...product,
                    quantity: quantity
                }
            ];
        });
    };

    // Increase quantity
    const increaseQuantity = (id) => {
        setCartItems((previousItems) =>
            previousItems.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Decrease quantity
    const decreaseQuantity = (id) => {
        setCartItems((previousItems) =>
            previousItems
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Remove product
    const removeFromCart = (id) => {
        setCartItems((previousItems) =>
            previousItems.filter((item) => item.id !== id)
        );
    };

    // Clear cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Calculate total quantity
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculate total price
    const cartTotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                clearCart,
                cartCount,
                cartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

// Custom hook
export const useCart = () => {
    return useContext(CartContext);
};

import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartService } from '../services';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const { isAuthenticated } = useAuth();

    const fetchCart = async () => {
        if (!isAuthenticated) return;

        try {
            setLoading(true);
            const data = await cartService.get();
            setCart(data.cart);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchCart();
        } else {
            setCart(null);
        }
    }, [isAuthenticated]);

    const addToCart = async (productId, quantity = 1) => {
        try {
            const data = await cartService.add(productId, quantity);
            setCart(data.cart);
            return data;
        } catch (error) {
            throw error;
        }
    };

    const updateQuantity = async (productId, quantity) => {
        try {
            const data = await cartService.update(productId, quantity);
            setCart(data.cart);
            return data;
        } catch (error) {
            throw error;
        }
    };

    const removeFromCart = async (productId) => {
        try {
            const data = await cartService.remove(productId);
            setCart(data.cart);
            return data;
        } catch (error) {
            throw error;
        }
    };

    const clearCart = async () => {
        try {
            await cartService.clear();
            setCart({ items: [] });
        } catch (error) {
            throw error;
        }
    };

    const getCartCount = () => {
        if (!cart?.items) return 0;
        return cart.items.reduce((total, item) => total + item.quantity, 0);
    };

    const value = {
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshCart: fetchCart,
        cartCount: getCartCount()
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

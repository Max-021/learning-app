import { create } from "zustand";
import { Product, CartItem } from "@/types";

interface CartState {
    cart: CartItem[],

    addItem: (product: Product) => void;
    removeItem: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    clearCart: () => void;

    getTotalItems: () => number;
    getTotalPrice: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
    cart: [],

    addItem: (product) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((item) => item.id === product.id);

        if (existingItem) {
            set({
                cart: currentCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            })
        } else {
            set({ cart: [...currentCart, { ...product, quantity: 1 }] });
        }
    },

    removeItem: (productId) => {
        set({
            cart: get().cart.filter((item) => item.id !== productId),
        })
    },

    updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
            get().removeItem(productId);
            return;
        }
        set({
            cart: get().cart.map((item) =>
                item.id === productId ? { ...item, quantity } : item
            ),
        });
    },

    clearCart: () => set({ cart: [] }),

    getTotalItems: () => {
        return get().cart.reduce((total, item) => total + item.quantity, 0);
    },

    getTotalPrice: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
    }
}));
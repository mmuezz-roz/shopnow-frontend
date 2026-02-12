import { create } from 'zustand';

const useCartStore = create((set, get) => ({
    cart: { items: [] },
    loading: false,
    error: null,

    // Get cart
    getCart: async () => {
        set({ loading: true, error: null });
        try {
            const storedCart = localStorage.getItem('cart');
            if (storedCart) {
                set({ cart: JSON.parse(storedCart), loading: false });
            } else {
                set({ cart: { items: [] }, loading: false });
            }
        } catch (error) {
            set({ error: 'Failed to load cart', loading: false });
        }
    },

    // Add to cart
    addToCart: async (product, quantity = 1) => {
        set({ loading: true, error: null });
        try {
            const currentCart = get().cart || { items: [] };
            const existingItemIndex = currentCart.items.findIndex(item => item.product._id === product._id);
            let newItems = [...currentCart.items];

            if (existingItemIndex >= 0) {
                newItems[existingItemIndex].quantity += quantity;
            } else {
                newItems.push({
                    _id: Date.now().toString(), // Generate a local unique ID
                    product: product,
                    quantity: quantity
                });
            }

            const newCart = { ...currentCart, items: newItems };
            localStorage.setItem('cart', JSON.stringify(newCart));
            set({ cart: newCart, loading: false });
            return newCart;
        } catch (error) {
            set({ error: 'Failed to add item', loading: false });
            throw new Error('Failed to add item');
        }
    },

    // Update cart item
    updateCartItem: async (itemId, quantity) => {
        set({ loading: true, error: null });
        try {
            const currentCart = get().cart;
            const newItems = currentCart.items.map(item =>
                item._id === itemId ? { ...item, quantity } : item
            );

            const newCart = { ...currentCart, items: newItems };
            localStorage.setItem('cart', JSON.stringify(newCart));
            set({ cart: newCart, loading: false });
        } catch (error) {
            set({ error: 'Failed to update item', loading: false });
        }
    },

    // Remove from cart
    removeFromCart: async (itemId) => {
        set({ loading: true, error: null });
        try {
            const currentCart = get().cart;
            const newItems = currentCart.items.filter(item => item._id !== itemId);

            const newCart = { ...currentCart, items: newItems };
            localStorage.setItem('cart', JSON.stringify(newCart));
            set({ cart: newCart, loading: false });
        } catch (error) {
            set({ error: 'Failed to remove item', loading: false });
        }
    },

    // Clear cart
    clearCart: async () => {
        set({ loading: true, error: null });
        try {
            localStorage.removeItem('cart');
            set({ cart: { items: [] }, loading: false });
        } catch (error) {
            set({ error: 'Failed to clear cart', loading: false });
        }
    },

    // Get cart count
    getCartCount: () => {
        const { cart } = get();
        if (!cart || !cart.items) return 0;
        return cart.items.reduce((total, item) => total + item.quantity, 0);
    },

    // Get cart total
    getCartTotal: () => {
        const { cart } = get();
        if (!cart || !cart.items) return 0;
        return cart.items.reduce(
            (total, item) => total + (item.product?.price || 0) * item.quantity,
            0
        );
    },
}));

export default useCartStore;

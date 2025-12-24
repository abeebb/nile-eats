class Store {
    constructor() {
        this.listeners = [];
        this.state = {
            user: JSON.parse(localStorage.getItem('nileeats_user')) || null,
            cart: [], // { item, quantity, restaurantId }
            activeOrder: null, // The current order in progress
            notifications: []
        };
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Actions
    setUser(user) {
        this.state.user = user;
        if (user) {
            localStorage.setItem('nileeats_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('nileeats_user');
        }
        this.notify();
    }

    addToCart(item, restaurantId) {
        // Clear cart if adding from different restaurant (simple logic)
        if (this.state.cart.length > 0 && this.state.cart[0].restaurantId !== restaurantId) {
            if (!confirm('Start a new basket? (Clears previous items)')) return;
            this.state.cart = [];
        }

        const existing = this.state.cart.find(i => i.item.id === item.id);
        if (existing) {
            existing.quantity++;
        } else {
            this.state.cart.push({ item, quantity: 1, restaurantId });
        }
        this.notify();
    }

    removeFromCart(itemId) {
        this.state.cart = this.state.cart.filter(i => i.item.id !== itemId);
        this.notify();
    }

    clearCart() {
        this.state.cart = [];
        this.notify();
    }

    placeOrder(order) {
        this.state.activeOrder = order;
        // In a real app we would save to backend. 
        // Here we mock it by saving to localStorage "orders" for the Rider side to see.
        const allOrders = JSON.parse(localStorage.getItem('nileeats_all_orders')) || [];
        allOrders.push(order);
        localStorage.setItem('nileeats_all_orders', JSON.stringify(allOrders));

        this.notify();
    }

    // For syncing across tabs (Primitive)
    sync() {
        // Implementation omitted for prototype
    }
}

const store = new Store();

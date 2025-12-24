// Imports removed; relying on global scope variables loaded by index.html

class App {
    constructor() {
        this.appEl = document.getElementById('app');
        this.currentView = 'login';
        this.params = {};

        // Subscribe to store updates
        store.subscribe(this.render.bind(this));

        // Initial Render
        this.init();
    }

    init() {
        if (store.state.user) {
            if (store.state.user.role === 'rider') {
                this.navigateTo('rider-dashboard');
            } else {
                this.navigateTo('home');
            }
        } else {
            this.navigateTo('login');
        }

        // Start Polling for Rider updates (Simulated socket)
        setInterval(() => {
            if (store.state.activeOrder || store.state.user?.role === 'rider') {
                // Refresh data from localStorage to simulate "Backend update"
                const allOrders = JSON.parse(localStorage.getItem('nileeats_all_orders')) || [];

                if (store.state.user?.role === 'rider') {
                    // Rider just needs re-render to see new orders
                    if (this.currentView === 'rider-dashboard') this.render();
                } else {
                    // User needs to check their active order status
                    const myOrder = allOrders.find(o => o.id === store.state.activeOrder?.id);
                    if (myOrder && myOrder.status !== store.state.activeOrder.status) {
                        store.state.activeOrder = myOrder;
                        store.notify(); // Trigger re-render
                    }
                }
            }
        }, 2000);
    }

    navigateTo(view, param = null) {
        this.currentView = view;
        this.params = param;
        this.render();
    }

    render() {
        let html = '';
        switch (this.currentView) {
            case 'login': html = Views.renderLogin(); break;
            case 'home': html = Views.renderUserHome(); break;
            case 'menu': html = Views.renderMenu(this.params); break;
            case 'checkout': html = Views.renderCheckout(); break;
            case 'tracking': html = Views.renderTracking(); break;
            case 'rider-dashboard': html = Views.renderRiderDashboard(); break;
            default: html = '<p>404 Not Found</p>';
        }
        this.appEl.innerHTML = html;
    }

    // --- Actions Exposed to Window ---

    handleLogin(role) {
        const user = {
            id: Date.now().toString(),
            name: role === 'rider' ? 'Rider Mike' : 'Student Alex',
            phone: '08012345678',
            role: role
        };
        store.setUser(user);
        if (role === 'rider') this.navigateTo('rider-dashboard');
        else this.navigateTo('home');
    }

    logout() {
        store.setUser(null);
        this.navigateTo('login');
    }

    addToCart(itemId, restaurantId) {
        const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
        // Local MOCK_MENU access
        const item = MOCK_MENU.find(i => i.id === itemId);

        store.addToCart(item, restaurantId);
        // visual feedback?
        alert('Added to cart!');
    }

    placeOrder(restaurantId, subtotal) {
        const locationId = document.getElementById('location-select').value;
        const note = document.getElementById('delivery-note').value;

        if (!locationId) {
            alert('Please select a delivery spot.');
            return;
        }

        const fee = calculateDeliveryFee(restaurantId, locationId);
        const locationName = LOCATIONS.find(l => l.id === locationId).name;
        const restaurantName = RESTAURANTS.find(r => r.id === restaurantId).name;

        const order = {
            id: Date.now().toString(),
            customerId: store.state.user.id,
            userName: store.state.user.name,
            userPhone: store.state.user.phone,
            restaurantId,
            restaurantName,
            locationId,
            locationName,
            description: note,
            items: store.state.cart,
            subtotal,
            deliveryFee: fee,
            total: subtotal + fee,
            status: 'pending_verif',
            createdAt: new Date().toISOString()
        };

        store.placeOrder(order);
        store.clearCart();
        this.navigateTo('tracking');
    }

    // Role: User actions
    userAcceptOrder(orderId) {
        this.updateOrderStatus(orderId, 'preparing');
        // Simulate payment success
        alert('Payment Successful!');
    }

    // Role: Rider actions
    riderVerifyOrder(orderId) {
        const time = prompt('Enter prep time in minutes (e.g. 15):', '15');
        if (!time) return;

        // Update order in localstorage
        const allOrders = JSON.parse(localStorage.getItem('nileeats_all_orders'));
        const orderIdx = allOrders.findIndex(o => o.id === orderId);
        if (orderIdx > -1) {
            allOrders[orderIdx].status = 'waiting_accept';
            allOrders[orderIdx].confirmedPrepTime = time;
            allOrders[orderIdx].riderId = store.state.user.id;
            allOrders[orderIdx].riderName = store.state.user.name;
            localStorage.setItem('nileeats_all_orders', JSON.stringify(allOrders));
            this.render(); // Refresh rider view
        }
    }

    riderUpdateStatus(orderId, status) {
        this.updateOrderStatus(orderId, status);
    }

    updateOrderStatus(orderId, status) {
        const allOrders = JSON.parse(localStorage.getItem('nileeats_all_orders'));
        const orderIdx = allOrders.findIndex(o => o.id === orderId);
        if (orderIdx > -1) {
            allOrders[orderIdx].status = status;
            localStorage.setItem('nileeats_all_orders', JSON.stringify(allOrders));

            // If we are consumer, update our local state too
            if (store.state.activeOrder?.id === orderId) {
                store.state.activeOrder.status = status;
                store.notify();
            } else {
                this.render();
            }
        }
    }
}

// Initialize App
window.app = new App();
// Expose for debugging
window.store = store;

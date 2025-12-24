// Imports removed; relying on global scope variables loaded by index.html

// Helper to sanitize HTML
const escape = (str) => {
    const p = document.createElement('p');
    p.textContent = str;
    return p.innerHTML;
};

const Views = {
    renderLogin: () => {
        return `
            <div class="view auth-hero flex-col">
                <div class="glass-card text-center" style="max-width: 320px; width: 100%;">
                    <h1 class="text-primary" style="font-size: 2.5rem; margin-bottom: 1rem;">NileEats</h1>
                    <p class="text-muted" style="margin-bottom: 2rem;">Premium Campus Dining</p>
                    
                    <div class="flex flex-col gap-4">
                        <button onclick="window.app.handleLogin('user')" class="btn btn-primary w-full">
                            <i class="uil uil-user"></i> Continue as Student
                        </button>
                        <button onclick="window.app.handleLogin('rider')" class="btn btn-secondary w-full">
                            <i class="uil uil-bicycle"></i> Continue as Rider
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    renderUserHome: () => {
        const restaurantsHtml = RESTAURANTS.map(r => `
            <div class="glass-card flex gap-4 items-center" onclick="window.app.navigateTo('menu', '${r.id}')" style="cursor: pointer; margin-bottom: 1rem;">
                <img src="${r.image}" alt="${r.name}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary);">
                <div class="flex-col w-full">
                    <div class="flex justify-between items-center">
                        <h3>${r.name}</h3>
                        <span class="text-primary text-xs flex items-center gap-1"><i class="uil uil-clock"></i> ${r.prepTime}</span>
                    </div>
                    <div class="flex gap-2" style="margin-top: 5px;">
                        ${r.tags.map(t => `<span class="text-xs" style="background: rgba(255,255,255,0.1); padding: 2px 8px; border-radius: 10px;">${t}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');

        return `
            <div class="view">
                <header class="flex justify-between items-center" style="margin-bottom: 20px;">
                    <div>
                        <h2 class="text-primary">Hey, ${store.state.user?.name || 'Student'}!</h2>
                        <p class="text-muted text-sm">Hungry?</p>
                    </div>
                    ${store.state.activeOrder ?
                `<button onclick="window.app.navigateTo('tracking')" class="btn btn-primary text-xs">Track Order</button>` :
                `<div class="text-muted"><i class="uil uil-user-circle" style="font-size: 2rem;"></i></div>`
            }
                </header>
                
                <h3 style="margin-bottom: 15px;">Campus Vendors</h3>
                <div class="restaurants-grid">
                    ${restaurantsHtml}
                </div>
            </div>
        `;
    },

    renderMenu: (restaurantId) => {
        const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
        if (!restaurant) return '<p>Restaurant not found</p>';

        const menuHtml = MOCK_MENU.map(item => `
            <div class="glass-card flex justify-between items-center" style="margin-bottom: 1rem;">
                <div>
                    <h4>${item.name}</h4>
                    <p class="text-muted text-xs" style="max-width: 200px;">${item.description}</p>
                    <p class="text-primary font-bold" style="margin-top: 5px;">₦${item.price}</p>
                </div>
                <button onclick="window.app.addToCart('${item.id}', '${restaurantId}')" class="btn btn-secondary" style="padding: 8px 12px;">
                    <i class="uil uil-plus"></i>
                </button>
            </div>
        `).join('');

        return `
            <div class="view">
                <button onclick="window.app.navigateTo('home')" class="btn btn-secondary text-xs" style="margin-bottom: 1rem;">
                    <i class="uil uil-arrow-left"></i> Back
                </button>
                <div class="flex items-center gap-4" style="margin-bottom: 2rem;">
                    <img src="${restaurant.image}" style="width: 60px; height: 60px; border-radius: 50%; border: 2px solid var(--primary);">
                    <div>
                        <h1>${restaurant.name}</h1>
                        <p class="text-muted text-sm">${restaurant.prepTime} Prep Time</p>
                    </div>
                </div>

                <h3>Menu</h3>
                <div class="menu-list" style="margin-top: 1rem;">
                    ${menuHtml}
                </div>
                
                ${store.state.cart.length > 0 ? `
                    <div style="position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); width: 90%; max-width: 440px;">
                        <button onclick="window.app.navigateTo('checkout')" class="btn btn-primary w-full justify-between">
                            <span>${store.state.cart.length} items</span>
                            <span>Checkout <i class="uil uil-arrow-right"></i></span>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    },

    renderCheckout: () => {
        const cart = store.state.cart;
        if (cart.length === 0) return Views.renderUserHome();

        const restaurant = RESTAURANTS.find(r => r.id === cart[0].restaurantId);
        const subtotal = cart.reduce((sum, i) => sum + (i.item.price * i.quantity), 0);

        // Setup Fee Calculation binding
        setTimeout(() => {
            const locSelect = document.getElementById('location-select');
            const feeDisplay = document.getElementById('fee-display');
            const totalDisplay = document.getElementById('total-display');

            if (locSelect) {
                locSelect.addEventListener('change', (e) => {
                    const fee = calculateDeliveryFee(restaurant.id, e.target.value);
                    feeDisplay.innerText = `₦${fee}`;
                    totalDisplay.innerText = `₦${subtotal + fee}`;
                });
            }
        }, 100);

        return `
            <div class="view">
                <button onclick="window.app.navigateTo('menu', '${restaurant.id}')" class="btn btn-secondary text-xs mb-4">
                    <i class="uil uil-arrow-left"></i> Back to Menu
                </button>
                
                <h2>Checkout</h2>
                <div class="glass-card" style="margin: 1rem 0;">
                    ${cart.map(i => `
                        <div class="flex justify-between items-center" style="padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
                            <span>${i.quantity}x ${i.item.name}</span>
                            <span>₦${i.item.price * i.quantity}</span>
                        </div>
                    `).join('')}
                    <div class="flex justify-between mt-4 font-bold">
                        <span>Subtotal</span>
                        <span>₦${subtotal}</span>
                    </div>
                </div>

                <h3>Delivery Details</h3>
                <div class="glass-card flex-col gap-4" style="margin-top: 1rem;">
                    <label class="text-sm text-muted">Delivery Spot (No GPS)</label>
                    <select id="location-select" class="input-field" style="background: #252830;">
                        <option value="">Select Location...</option>
                        ${LOCATIONS.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}
                    </select>

                    <label class="text-sm text-muted">Instructions / Description</label>
                    <input type="text" id="delivery-note" class="input-field" placeholder="e.g., Wearing a red shirt near the entrance">
                </div>

                <div class="glass-card" style="margin-top: 1rem; background: rgba(16, 185, 129, 0.1); border-color: var(--success);">
                    <div class="flex justify-between items-center">
                        <span>Delivery Fee</span>
                        <span id="fee-display">₦0</span>
                    </div>
                    <div class="flex justify-between items-center" style="margin-top: 8px; font-size: 1.2rem; font-weight: bold; color: var(--success);">
                        <span>Total to Pay</span>
                        <span id="total-display">₦${subtotal}</span>
                    </div>
                </div>

                <div class="mt-8 text-center text-xs text-muted mb-4">
                    Payment is only required AFTER Rider confirms availability.
                </div>
                
                <button onclick="window.app.placeOrder('${restaurant.id}', ${subtotal})" class="btn btn-primary w-full">
                    Place Order & Verify <i class="uil uil-check-circle"></i>
                </button>
            </div>
        `;
    },

    renderTracking: () => {
        const order = store.state.activeOrder;
        if (!order) return '<div class="view">No active order</div>';

        const statusMap = {
            'pending_verif': { label: 'Rider Verifying...', icon: 'uil-search', color: 'var(--warning)', desc: 'Rider is checking with the vendor.' },
            'waiting_accept': { label: 'Availability Confirmed', icon: 'uil-check', color: 'var(--success)', desc: 'Food is available! Please accept to pay.' },
            'preparing': { label: 'Preparing Food', icon: 'uil-utensils', color: 'var(--info)', desc: 'The kitchen is cooking your meal.' },
            'on_way': { label: 'Rider is Moving', icon: 'uil-truck', color: 'var(--primary)', desc: 'Food is on the way to your spot.' },
            'delivered': { label: 'Delivered', icon: 'uil-smile', color: 'var(--success)', desc: 'Bon appetit!' }
        };

        const s = statusMap[order.status] || statusMap['pending_verif'];

        return `
            <div class="view flex-col items-center">
                <div class="glass-card w-full text-center" style="padding: 2rem; margin-top: 2rem;">
                    <i class="uil ${s.icon}" style="font-size: 3rem; color: ${s.color};"></i>
                    <h2 style="color: ${s.color}; margin-top: 1rem;">${s.label}</h2>
                    <p class="text-muted">${s.desc}</p>
                </div>

                ${order.status === 'waiting_accept' ? `
                    <div class="glass-card w-full mt-4 animate-fade-in">
                        <h3>Order Summary</h3>
                        <p>Prep Time: ${order.confirmedPrepTime} mins</p>
                        <p class="font-bold text-primary">Total: ₦${order.total}</p>
                        <button onclick="window.app.userAcceptOrder('${order.id}')" class="btn btn-primary w-full mt-4">
                            Accept & Pay
                        </button>
                    </div>
                ` : ''}

                ${['preparing', 'on_way', 'delivered'].includes(order.status) ? `
                    <div class="glass-card w-full mt-4">
                        <h3 class="flex items-center gap-2"><i class="uil uil-bicycle"></i> Your Rider</h3>
                        <div class="flex items-center gap-4 mt-4">
                            <div style="width: 50px; height: 50px; background: #333; border-radius: 50%;"></div>
                            <div>
                                <p class="font-bold">${order.riderName || 'John Doe'}</p>
                                <p class="text-xs text-muted">${order.riderPhone || '08012345678'}</p>
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                <div class="mt-auto mb-8">
                     <p class="text-xs text-muted text-center">Order ID: #${order.id.slice(0, 6)}</p>
                </div>
            </div>
        `;
    },

    renderRiderDashboard: () => {
        // Fetch all orders from localStorage (Mock backend)
        const allOrders = JSON.parse(localStorage.getItem('nileeats_all_orders')) || [];
        // Filter active orders
        const pending = allOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled');

        return `
            <div class="view">
                <header class="flex justify-between items-center mb-4">
                    <h2>Rider Portal</h2>
                    <button onclick="window.app.logout()" class="btn btn-secondary text-xs">Logout</button>
                </header>

                <div class="flex gap-2 overflow-x-auto mb-4">
                    <div class="glass p-2 px-4 rounded-full text-primary border border-primary">Active (${pending.length})</div>
                </div>

                <div class="flex-col gap-4">
                    ${pending.map(order => `
                        <div class="glass-card">
                            <div class="flex justify-between mb-2">
                                <span class="badge" style="background: rgba(255,255,255,0.1); padding: 2px 8px; border-radius: 4px; font-size: 0.8rem;">
                                    #${order.id.slice(0, 4)}
                                </span>
                                <span class="text-primary font-bold">₦${order.total}</span>
                            </div>
                            <h3>${order.restaurantName} -> ${order.locationName}</h3>
                            <p class="text-muted text-sm my-2">${order.description || 'No description'}</p>
                            
                            <div class="mt-4 pt-4 border-t border-white/10">
                                ${order.status === 'pending_verif' ? `
                                    <button onclick="window.app.riderVerifyOrder('${order.id}')" class="btn btn-primary w-full text-sm">
                                        Verify Availability
                                    </button>
                                ` : ''}
                                ${order.status === 'waiting_accept' ? `
                                    <button class="btn btn-secondary w-full text-sm" disabled>Waiting for User Payment...</button>
                                ` : ''}
                                ${order.status === 'preparing' ? `
                                    <button onclick="window.app.riderUpdateStatus('${order.id}', 'on_way')" class="btn btn-primary w-full text-sm">
                                        Pick Up & Start Delivery
                                    </button>
                                ` : ''}
                                ${order.status === 'on_way' ? `
                                    <div class="mb-4">
                                        <p class="text-xs text-muted">Customer: ${order.userName} - ${order.userPhone}</p>
                                    </div>
                                    <button onclick="window.app.riderUpdateStatus('${order.id}', 'delivered')" class="btn btn-success w-full text-sm" style="background: var(--success);">
                                        Mark Delivered
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                    ${pending.length === 0 ? '<p class="text-center text-muted mt-10">No active orders</p>' : ''}
                </div>
            </div>
        `;
    }
};

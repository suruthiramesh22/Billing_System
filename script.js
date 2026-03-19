// Default Data
const defaultMenu = [
    { id: '1', name: 'Idly', price: 20, image: 'https://t3.ftcdn.net/jpg/02/21/25/16/360_F_221251677_H4e9ADfkdV8kyLRLbHrU9oxzy4DDaxth.jpg' },
    { id: '2', name: 'Puttu', price: 25, image: 'https://www.clubmahindra.com/blog/media/section_images/ajourneyin-b1a9b6850cc6a2d.jpg' },
    { id: '3', name: 'Poori', price: 30, image: 'https://i2.wp.com/www.vegrecipesofindia.com/wp-content/uploads/2020/11/puri.jpg' },
    { id: '4', name: 'Coffee', price: 15, image: 'https://tse2.mm.bing.net/th/id/OIP.AvQZiSmNFlZa5S95aDcoSgHaE8?w=1200&h=800&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: '5', name: 'Dosa', price: 40, image: 'https://tse2.mm.bing.net/th/id/OIP.-Wq47M6wRCr0oyCs_d41UQHaE8?w=1116&h=744&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: '6', name: 'Vada', price: 20, image: 'https://tse2.mm.bing.net/th/id/OIP.-_8i9kzqqPSmNRMF7nMdZwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: '7', name: 'Pazhampori', price: 20, image: 'https://i.pinimg.com/736x/d2/2a/85/d22a853f5808c36651c32ece1f399655.jpg' },
    { id: '8', name: 'Appam', price: 25, image: 'https://tse2.mm.bing.net/th/id/OIP.2hO66VyhU1m6axk38PgCCAHaGQ?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: '9', name: 'Parotta', price: 30, image: 'https://tse1.mm.bing.net/th/id/OIP.yOpvomlcjAbZ9I9pbDPNWwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: '10', name: 'Chapathi', price: 30, image: 'https://static.vecteezy.com/system/resources/thumbnails/042/665/441/small_2x/ai-generated-appetizing-indian-chapati-in-a-restaurant-indian-national-dish-generative-ai-photo.jpg' },
    { id: '11', name: 'Chicken Biryani', price: 120, image: 'https://static.vecteezy.com/system/resources/previews/040/703/949/non_2x/ai-generated-royal-feast-master-the-art-of-chicken-biryani-at-home-generative-ai-photo.jpg' },
    { id: '12', name: 'Meals', price: 80, image: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/3c3df5a0b4158033995501ffc5268eb3' },
    { id: '13', name: 'Samosa', price: 15, image: 'https://tse4.mm.bing.net/th/id/OIP.5NbdlsqmAWd5lguis9ENXgHaJB?w=1200&h=1461&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: '14', name: 'Idiyappam', price: 30, image: 'https://tse2.mm.bing.net/th/id/OIP.it8MZU6o1auPd-mGzwy4_gHaEK?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: '15', name: 'Pongal', price: 40, image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/01/pongal-ven-pongal.jpg' },
    { id: '16', name: 'Tea', price: 15, image: 'https://tse1.explicit.bing.net/th/id/OIP.4kxmk-YTISTeRypVBYgDfAHaF_?w=768&h=621&rs=1&pid=ImgDetMain&o=7&rm=3' }
];

// App State
let menuItems = [];
let cart = [];
let currentOrder = null;
let currentMonthOrders = [];

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const cartItemsContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const currentOrderIdEl = document.getElementById('current-order-id');

// Setup Modals
const setupModals = () => {
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close-modal');

    closeBtns.forEach(btn => {
        btn.onclick = function () {
            modals.forEach(m => m.classList.remove('show'));
        }
    });

    window.onclick = function (event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('show');
        }
    }
};

const showModal = (id) => {
    document.getElementById(id).classList.add('show');
};

const hideModal = (id) => {
    document.getElementById(id).classList.remove('show');
};

// Toast Notifications
const showToast = (message, isError = false) => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : ''}`;
    toast.innerHTML = `<i class="fas ${isError ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Initialize App
const initApp = () => {
    // Load menu from local storage or set default
    const storedMenu = localStorage.getItem('sh_menu_v6');
    if (storedMenu) {
        menuItems = JSON.parse(storedMenu);
    } else {
        menuItems = [...defaultMenu];
        localStorage.setItem('sh_menu_v6', JSON.stringify(menuItems));
    }

    // Load orders
    const storedOrders = localStorage.getItem('sh_orders');
    if (storedOrders) {
        currentMonthOrders = JSON.parse(storedOrders); // Simplified for now
    }

    renderMenu();
    updateCartUI();
    setupModals();
    setupEventListeners();
    generateOrderId();
};

const generateOrderId = () => {
    const id = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    currentOrderIdEl.innerText = id;
    return id;
};

// Render Menu
const renderMenu = (filter = '') => {
    menuGrid.innerHTML = '';
    const filteredItems = menuItems.filter(item => item.name.toLowerCase().includes(filter.toLowerCase()));

    filteredItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        // Add error handling for images just in case
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="item-img" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60'">
            <div class="item-name">${item.name}</div>
            <div class="item-price">₹${item.price}</div>
        `;
        div.onclick = () => addToCart(item);
        menuGrid.appendChild(div);
    });
};

// Cart Functions
const addToCart = (item) => {
    const existing = cart.find(cartItem => cartItem.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateCartUI();
    updateCartBadge();
    showToast(`${item.name} added to cart!`);
};

const updateQty = (id, change) => {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
};

const removeFromCart = (id) => {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
};

const clearCart = () => {
    if (cart.length === 0) return;
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        updateCartUI();
        updateCartBadge();
        generateOrderId();
    }
};

// Mobile Tab Switching
const switchTab = (tabId) => {
    const isMobile = window.innerWidth <= 768;
    if (!isMobile) return;

    const menuSection = document.querySelector('.menu-section');
    const billingSection = document.querySelector('.billing-section');
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.tab === tabId) item.classList.add('active');
    });

    if (tabId === 'menu') {
        menuSection.classList.remove('hidden-mobile');
        billingSection.classList.add('hidden-mobile');
    } else if (tabId === 'billing') {
        menuSection.classList.add('hidden-mobile');
        billingSection.classList.remove('hidden-mobile');
    } else if (tabId === 'admin') {
        openManageMenu();
    } else if (tabId === 'reports') {
        openSalesReport();
    }
};

const updateCartBadge = () => {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const count = cart.reduce((sum, item) => sum + item.qty, 0);
        badge.innerText = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
};

const updateCartUI = () => {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fas fa-shopping-basket"></i>
                <p>Cart is empty</p>
            </div>
        `;
        subtotalEl.innerText = '₹0.00';
        totalEl.innerText = '₹0.00';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price} each</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
                <span class="item-qty">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
            </div>
            <div class="cart-item-total">₹${itemTotal}</div>
            <button class="remove-btn" onclick="removeFromCart('${item.id}')"><i class="fas fa-times"></i></button>
        `;
        cartItemsContainer.appendChild(div);
    });

    subtotalEl.innerText = `₹${total.toFixed(2)}`;
    totalEl.innerText = `₹${total.toFixed(2)}`;
    updateCartBadge();
};

// Payment System
const handlePayment = () => {
    if (cart.length === 0) {
        showToast('Cart is empty!', true);
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('payment-total').innerText = `₹${total.toFixed(2)}`;
    showModal('payment-modal');
};

const confirmPayment = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const orderId = currentOrderIdEl.innerText;
    const date = new Date();

    const order = {
        id: orderId,
        date: date.toISOString(),
        items: [...cart],
        total: total
    };

    // Save Order
    currentMonthOrders.push(order);
    localStorage.setItem('sh_orders', JSON.stringify(currentMonthOrders));

    showToast('Payment Successful!');
    hideModal('payment-modal');

    // Reset Cart
    cart = [];
    updateCartUI();
    generateOrderId();
};

// Generate Invoice (PDF)
const generateInvoice = () => {
    if (cart.length === 0) {
        showToast('Cart is empty. Cannot generate invoice.', true);
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const orderId = currentOrderIdEl.innerText;
    const date = new Date().toLocaleString();

    // Header
    doc.setFontSize(22);
    doc.setTextColor(126, 87, 194); // Primary color
    doc.text('Suruthi Hotel', 105, 20, { align: 'center' });

    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Restaurant Billing System', 105, 28, { align: 'center' });

    doc.setFontSize(10);
    doc.setTextColor(50);
    doc.text(`Order ID: ${orderId}`, 14, 45);
    doc.text(`Date & Time: ${date}`, 14, 52);

    // Table
    const tableData = cart.map((item, index) => [
        index + 1,
        item.name,
        `Rs. ${item.price}`,
        item.qty,
        `Rs. ${item.price * item.qty}`
    ]);

    doc.autoTable({
        startY: 60,
        head: [['#', 'Item Name', 'Price', 'Qty', 'Total']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [126, 87, 194] },
        foot: [['', '', '', 'Grand Total:', `Rs. ${total}`]],
        footStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' }
    });

    // Footer
    doc.setFontSize(10);
    doc.text('Thank you for dining with us!', 105, doc.lastAutoTable.finalY + 20, { align: 'center' });

    doc.save(`Invoice_${orderId}.pdf`);
    showToast('Invoice Downloaded!');
};

// Admin / Manage Menu
const openManageMenu = () => {
    renderAdminMenu();
    showModal('manage-menu-modal');
};

const renderAdminMenu = () => {
    const tbody = document.getElementById('admin-menu-tbody');
    tbody.innerHTML = '';

    menuItems.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${item.image}" width="40" height="40" style="border-radius:5px; object-fit:cover;"></td>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button class="btn btn-outline" style="padding: 5px 10px; margin-right: 5px;" onclick="editMenuItem('${item.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger" style="padding: 5px 10px;" onclick="deleteMenuItem('${item.id}')"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
};

const saveMenuItem = () => {
    const idInput = document.getElementById('edit-item-id').value;
    const name = document.getElementById('item-name').value;
    const price = parseFloat(document.getElementById('item-price').value);
    const image = document.getElementById('item-image').value;

    if (!name || isNaN(price) || !image) {
        showToast('Please fill all fields', true);
        return;
    }

    if (idInput) {
        // Edit
        const idx = menuItems.findIndex(i => i.id === idInput);
        if (idx !== -1) {
            menuItems[idx] = { id: idInput, name, price, image };
            
            // Re-sync with cart items if they are currently in the order
            const cartItem = cart.find(c => c.id === idInput);
            if (cartItem) {
                cartItem.name = name;
                cartItem.price = price;
                cartItem.image = image;
                updateCartUI(); // Update UI with latest price logic
            }
            showToast('Item updated!');
        }
    } else {
        // Add
        const newId = Date.now().toString();
        menuItems.push({ id: newId, name, price, image });
        showToast('Item added!');
    }

    // Save & Refresh
    localStorage.setItem('sh_menu_v6', JSON.stringify(menuItems));

    window.cancelEditItem();
};

window.cancelEditItem = () => {
    // Clear form
    document.getElementById('edit-item-id').value = '';
    document.getElementById('item-name').value = '';
    document.getElementById('item-price').value = '';
    document.getElementById('item-image').value = '';

    // Reset Buttons
    document.getElementById('save-btn-text').innerText = 'Save';
    document.getElementById('btn-save-item').querySelector('i').className = 'fas fa-plus';
    document.getElementById('btn-cancel-edit').style.display = 'none';

    renderAdminMenu();
    renderMenu();
};

window.editMenuItem = (id) => {
    const item = menuItems.find(i => i.id === id);
    if (item) {
        document.getElementById('edit-item-id').value = item.id;
        document.getElementById('item-name').value = item.name;
        document.getElementById('item-price').value = item.price;
        document.getElementById('item-image').value = item.image;
        
        // Show update buttons
        document.getElementById('save-btn-text').innerText = 'Update';
        document.getElementById('btn-save-item').querySelector('i').className = 'fas fa-save';
        document.getElementById('btn-cancel-edit').style.display = 'inline-block';
    }
};

window.deleteMenuItem = (id) => {
    if (confirm('Delete this item?')) {
        menuItems = menuItems.filter(i => i.id !== id);
        localStorage.setItem('sh_menu_v6', JSON.stringify(menuItems));
        renderAdminMenu();
        renderMenu();
        showToast('Item deleted');
    }
};

// Sales Report
const openSalesReport = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Filter orders for current month
    const monthlyOrders = currentMonthOrders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
    });

    let totalRevenue = 0;
    let itemCounts = {};

    const tbody = document.getElementById('report-orders-tbody');
    tbody.innerHTML = '';

    // Reverse to show latest first
    [...monthlyOrders].reverse().forEach(order => {
        totalRevenue += order.total;

        let itemsStr = order.items.map(i => {
            // Track item sales
            itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty;
            return `${i.name} (x${i.qty})`;
        }).join(', ');

        const dateStr = new Date(order.date).toLocaleString();

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${order.id}</td>
            <td>${dateStr}</td>
            <td>${itemsStr}</td>
            <td>₹${order.total}</td>
        `;
        tbody.appendChild(tr);
    });

    // Find most sold item
    let mostSold = '-';
    let maxCount = 0;
    for (const [name, count] of Object.entries(itemCounts)) {
        if (count > maxCount) {
            maxCount = count;
            mostSold = name;
        }
    }

    document.getElementById('report-total-orders').innerText = monthlyOrders.length;
    document.getElementById('report-total-revenue').innerText = `₹${totalRevenue.toFixed(2)}`;
    document.getElementById('report-most-sold').innerText = mostSold;

    showModal('sales-report-modal');
};

// Export CSV
const downloadCSV = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyOrders = currentMonthOrders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
    });

    if (monthlyOrders.length === 0) {
        showToast('No orders this month to export.', true);
        return;
    }

    let csvContent = "Order ID,Date,Item Name,Quantity,Total\n";

    monthlyOrders.forEach(order => {
        const dateStr = new Date(order.date).toLocaleString().replace(/,/g, ''); // Remove commas to avoid CSV splitting

        order.items.forEach(item => {
            const itemTotal = item.price * item.qty;
            csvContent += `${order.id},${dateStr},${item.name},${item.qty},${itemTotal}\n`;
        });

        // Add a total row for the order for clarity (Optional based on requirements, avoiding it for strict schema match but user requested Order total per row. The prompt asked for: Format: Order ID, Date, Item Name, Quantity, Total. So above format is correct).
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Sales_Report_${currentMonth + 1}_${currentYear}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('CSV Exported!');
};

// Setup Event Listeners
const setupEventListeners = () => {
    // Menu Search
    document.getElementById('search-menu').addEventListener('input', (e) => {
        renderMenu(e.target.value);
    });

    // Main Actions
    document.getElementById('btn-clear-cart').addEventListener('click', clearCart);
    document.getElementById('btn-generate-invoice').addEventListener('click', generateInvoice);
    document.getElementById('btn-pay-now').addEventListener('click', handlePayment);

    // Header Actions
    document.getElementById('btn-manage-menu').addEventListener('click', openManageMenu);
    document.getElementById('btn-sales-report').addEventListener('click', openSalesReport);

    // Payment Modal Actions
    const paymentBtns = document.querySelectorAll('.btn-payment-method');
    const qrSection = document.getElementById('qr-section');

    paymentBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            paymentBtns.forEach(b => b.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');

            if (target.dataset.method === 'qr') {
                qrSection.classList.remove('hidden');
            } else {
                qrSection.classList.add('hidden');
            }
        });
    });

    document.getElementById('btn-confirm-payment').addEventListener('click', confirmPayment);

    // Admin Actions
    document.getElementById('btn-save-item').addEventListener('click', saveMenuItem);
    document.getElementById('btn-cancel-edit').addEventListener('click', window.cancelEditItem);

    // Report Actions
    document.getElementById('btn-download-csv').addEventListener('click', downloadCSV);

    // Mobile Nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tab = e.currentTarget.dataset.tab;
            switchTab(tab);
        });
    });

    // Handle Resize for Tab Visibility
    window.addEventListener('resize', () => {
        const isMobile = window.innerWidth <= 768;
        const menuSection = document.querySelector('.menu-section');
        const billingSection = document.querySelector('.billing-section');
        
        if (!isMobile) {
            menuSection.classList.remove('hidden-mobile');
            billingSection.classList.remove('hidden-mobile');
        } else {
            // Default to menu on resize to mobile
            switchTab('menu');
        }
    });

    // Auto-switch to billing tab on mobile if user adds item and is on menu tab
    const originalAddToCart = addToCart;
    addToCart = (item) => {
        originalAddToCart(item);
        const isMobile = window.innerWidth <= 768;
        const activeItem = document.querySelector('.nav-item.active');
        const activeTab = activeItem ? activeItem.dataset.tab : 'menu';
        if (isMobile && activeTab === 'menu') {
            // We just let the badge update for better UX
        }
    };
};

// Initialize
window.onload = initApp;

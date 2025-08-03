// This function runs once the entire HTML document has been loaded and parsed.
document.addEventListener('DOMContentLoaded', function() {

    // --- Theme Toggle Logic ---
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    function setTheme(mode) {
        if (mode === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fa fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            themeToggle.innerHTML = '<i class="fa fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    }

    (function initializeTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setTheme('dark');
        }
    })();

    themeToggle.addEventListener('click', () => {
        setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
    });

    // --- Checkout Logic ---

    // A complete product list. In a real app, this would come from a database or a shared module.
    const products = [
        { id: 1, name: "iPhone 15 Pro Max", price: 1170, img: "images/Iphones products/Iphone 15 pro Max.jpg" },
        { id: 2, name: "MacBook Air M3", price: 1350, img: "images/Iphones products/Mac book AM3.jpg" },
        { id: 3, name: "AirPods Pro 2", price: 225, img: "images/Iphones products/Airpods pro 2.jpg" },
        { id: 4, name: "iPhone 14", price: 720, img: "images/Iphones products/Iphone 14.jpg" },
        { id: 5, name: "MacBook Pro 16", price: 2430, img: "images/Iphones products/Macbook Pro 16.jpg" },
        { id: 6, name: "Apple Magic Keyboard", price: 90, img: "images/Iphones products/Apple magic keyboard.jpg" },
        { id: 7, name: "Galaxy Z Flip 5", price: 900, img: "images/Samsung products/Galaxy z flip 5.jpg" },
        { id: 8, name: "Galaxy Book2 360", price: 1080, img: "images/Samsung products/Galaxy book 2 360.jpg" },
        { id: 9, name: "Samsung Wireless Charger Duo", price: 80, img: "images/Samsung products/Samsung wireless Charger duo.jpg" },
        { id: 10, name: "SmartThings Cam", price: 80, img: "images/Samsung products/Smartthings cam.jpg" },
        { id: 11, name: "Galaxy Watch + Buds Bundle", price: 450, img: "images/Samsung products/Galaxy watch+ buds bundle.jpg" },
        { id: 12, name: "Samsung Smart Air Purifier AX90", price: 450, img: "images/Samsung products/Samsung smart air purifier.jpg" },
        { id: 13, name: "Lumia 950 XL", price: 270, img: "images/microsoft products/Lumia 950 XL.jpeg" },
        { id: 14, name: "Surface Pro 9", price: 1440, img: "images/microsoft products/Surface Pro 9.jpg" },
        { id: 15, name: "Microsoft Arc Mouse", price: 70, img: "images/microsoft products/Microsoft Arc Mouse.jpg" },
        { id: 16, name: "Surface Smart Thermostat", price: 115, img: "images/microsoft products/Surface Smart Thermostat.jpg" },
        { id: 17, name: "Surface Laptop + Headset Kit", price: 990, img: "images/microsoft products/Surface Laptop + Headset Kit.jpg" },
        { id: 18, name: "Microsoft Surface Cam Indoor", price: 160, img: "images/microsoft products/Microsoft Surface Cam Indoor.jpg" },
        { id: 19, name: "Lenovo Legion Phone Duel 2", price: 630, img: "images/Lenovo products/Lenovo Legion Phone Duel 2.jpg" },
        { id: 20, name: "Lenovo ThinkPad X1 Carbon Gen 11", price: 1820, img: "images/Lenovo products/Lenovo ThinkPad X1 Carbon Gen 11.jpg" },
        { id: 21, name: "Lenovo Yoga Mouse", price: 60, img: "images/Lenovo products/Lenovo Yoga Mouse.jpg" },
        { id: 22, name: "Lenovo Smart Clock Essential", price: 45, img: "images/Lenovo products/Lenovo Smart Clock Essential.jpg" },
        { id: 23, name: "Legion Gaming Bundle", price: 1440, img: "images/Lenovo products/Legion Gaming Bundle.jpg" },
        { id: 24, name: "Lenovo Smart Frame", price: 360, img: "images/Lenovo products/Lenovo Smart Frame.jpg" },
        { id: 25, name: "HP Elite x3", price: 315, img: "images/Hp products/HP Elite x3.jpg" },
        { id: 26, name: "HP Spectre x360", price: 1350, img: "images/Hp products/HP Spectre x360.jpg" },
        { id: 27, name: "HP Wireless Mouse X3000", price: 15, img: "images/Hp products/HP Wireless Mouse X3000.jpg" },
        { id: 28, name: "HP Smart Tank Assistant", price: 260, img: "images/Hp products/HP Smart Tank Assistant.jpg" },
        { id: 29, name: "HP Envy + Printer Bundle", price: 1000, img: "images/Hp products/HP Envy + Printer Bundle.jpg" },
        { id: 30, name: "HP Home Security Cam 360", price: 135, img: "images/Hp products/HP Home Security Cam 360.jpg" },
        { id: 31, name: "Dell Streak Pro D43", price: 180, img: "images/Dell products/Dell Streak Pro D43.jpg" },
        { id: 32, name: "DELL XPS 13 Plus", price: 1850, img: "images/Dell products/Dell XPS 13 Plus.jpg" },
        { id: 33, name: "Dell Premier Keyboard & Mouse KM7321W", price: 90, img: "images/Dell products/Dell Premier Wireless Keyboard and Mouse KM7321W.jpg" },
        { id: 34, name: "Dell Smart Desktop Dock", price: 230, img: "images/Dell products/Dell Smart Desktop Dock.jpg" },
        { id: 35, name: "DELL Inspiron + Monitor Bundle", price: 810, img: "images/Dell products/Dell Inspiron + Monitor Bundle.jpg" },
        { id: 36, name: "Dell Smart Monitor Hub", price: 500, img: "images/Dell products/Dell Smart Monitor Hub.jpg" },
        { id: 37, name: "Logitech StreamCam", price: 150, img: "images/Logitech products/Logitech StreamCam.jpg" },
        { id: 38, name: "Logitech Rugged Combo 4", price: 115, img: "images/Logitech products/Logitech Rugged Combo 4 Keyboard Case for iPad).jpg" },
        { id: 39, name: "Logitech G Pro X 2 Lightspeed", price: 225, img: "images/Logitech products/Logitech G Pro X 2 Lightspeed Headset.jpg" },
        { id: 40, name: "Logitech Harmony Elite", price: 315, img: "images/Logitech products/Logitech Harmony Elite.jpg" },
        { id: 41, name: "Logitech Creator Pack", price: 400, img: "images/Logitech products/Logitech Creator Pack (Deal).jpg" },
        { id: 42, name: "Logitech Circle View", price: 180, img: "images/Logitech products/Logitech Circle View.jpg" },
    ];

    function getCheckoutCart() {
        try {
            return JSON.parse(localStorage.getItem('checkoutCart') || '[]');
        } catch {
            return [];
        }
    }

    function getCartItemsWithQty(cart) {
        const counts = cart.reduce((acc, id) => {
            acc[id] = (acc[id] || 0) + 1;
            return acc;
        }, {});
        
        return Object.entries(counts).map(([id, qty]) => {
            const product = products.find(p => p.id === Number(id));
            return product ? { ...product, qty } : null;
        }).filter(Boolean);
    }

    function renderCheckout() {
        const cart = getCheckoutCart();
        const checkoutContent = document.getElementById('checkoutContent');

        if (!cart.length) {
            checkoutContent.innerHTML = `<div class="order-success" style="color:var(--muted);"><i class="fa fa-shopping-basket"></i><br>Your cart for checkout is empty.<br><a href="products.html">Continue Shopping</a></div>`;
            return;
        }

        const items = getCartItemsWithQty(cart);
        let total = 0;
        const summaryList = items.map(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            return `
                <li>
                    <span class="summary-product">${item.name} <span style="color:var(--muted);font-size:0.9em;">x${item.qty}</span></span>
                    <span>Ksh ${subtotal.toLocaleString()}</span>
                </li>
            `;
        }).join('');

        checkoutContent.innerHTML = `
            <form class="checkout-form" id="checkoutForm" autocomplete="off">
                <h3><i class="fa fa-truck"></i> Shipping Details</h3>
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name" required placeholder="Your Name">
                
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" required placeholder="you@example.com">
                
                <label for="address">Address</label>
                <input type="text" id="address" name="address" required placeholder="Street, Building, etc.">
                
                <div class="form-row">
                    <div>
                        <label for="city">City</label>
                        <input type="text" id="city" name="city" required placeholder="e.g., Nairobi">
                    </div>
                    <div>
                        <label for="zip">ZIP Code</label>
                        <input type="text" id="zip" name="zip" required placeholder="e.g., 00100">
                    </div>
                </div>
                
                <label for="country">Country</label>
                <input type="text" id="country" name="country" required value="Kenya">
                
                <h3 style="margin-top:2rem;"><i class="fa fa-credit-card"></i> Payment Details</h3>
                <label for="card">Card Number</label>
                <input type="text" id="card" name="card" required maxlength="19" placeholder="1234 5678 9012 3456" pattern="[0-9 ]{19}">
                
                <div class="form-row">
                    <div>
                        <label for="exp">Expiry Date</label>
                        <input type="text" id="exp" name="exp" required maxlength="5" placeholder="MM/YY" pattern="\\d{2}/\\d{2}">
                    </div>
                    <div>
                        <label for="cvv">CVV</label>
                        <input type="password" id="cvv" name="cvv" required maxlength="4" placeholder="CVV" pattern="\\d{3,4}">
                    </div>
                </div>
                
                <button class="btn-place-order" type="submit"><i class="fa fa-lock"></i> Place Order Securely</button>
            </form>
            
            <aside class="checkout-summary">
                <div class="summary-title"><i class="fa fa-receipt"></i> Order Summary</div>
                <ul class="summary-list">${summaryList}</ul>
                <div class="summary-total">
                    <span>Total</span>
                    <span>Ksh ${total.toLocaleString()}</span>
                </div>
            </aside>
        `;

        document.getElementById('checkoutForm').addEventListener('submit', function(e) {
            e.preventDefault();
            placeOrder();
        });
    }

    function placeOrder() {
        // Clear the carts from localStorage
        localStorage.removeItem('cart');
        localStorage.removeItem('checkoutCart');
        
        // Display the success message
        const checkoutContent = document.getElementById('checkoutContent');
        checkoutContent.innerHTML = `
            <div class="order-success">
                <i class="fa fa-check-circle"></i><br>
                Thank you for your order!
                <p style="color:var(--muted);font-size:1.1rem; margin-top: 0.5rem;">A confirmation email has been sent to you.</p>
                <a href="products.html" style="margin-top: 1rem; display: inline-block;">Continue Shopping</a>
            </div>
        `;
        // Clear the title as well
        document.querySelector('.checkout-title').style.display = 'none';
    }

    // Initial render on page load
    renderCheckout();
});

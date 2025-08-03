// Wait for the entire HTML document to load before running the script.
// This ensures that all HTML elements are available for manipulation.
document.addEventListener('DOMContentLoaded', function() {

    // --- Theme Toggle Logic ---
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Function to apply the selected theme (dark or light)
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

    // Check for a saved theme in localStorage or user's system preference on page load
    (function() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setTheme('dark');
        }
    })();

    // Add a click event listener to the theme toggle button
    themeToggle.addEventListener('click', () => {
        setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
    });

    // --- Product Data and Rendering Logic ---

    // A complete list of all products with their details.
    // In a real application, this data would likely come from a server or database.
    const products = [
        { id: 1, name: "iPhone 15 Pro Max", price: 1170, img: "images/Iphones products/Iphone 15 pro Max.jpg", desc: "iPhone 15 Pro Max from Apple delivers top-tier performance in the phone category.", specs: { "Display": "6.7\" AMOLED", "Processor": "A17 Bionic", "RAM": "8GB", "Storage": "512GB", "Camera": "Triple 50MP", "Battery": "3000mAh", "Connectivity": "5G, Wi-Fi 6, Bluetooth 5.3" }},
        { id: 2, name: "MacBook Air M3", price: 1350, img: "images/Iphones products/Mac book AM3.jpg", desc: "MacBook Air M3 from Apple delivers top-tier performance in the laptop category.", specs: { "Display": "15.6\" OLED", "Processor": "Intel i7", "RAM": "8GB", "Storage": "512GB SSD", "Battery": "Up to 20 hrs", "Camera": "HD 720p", "Connectivity": "Wi-Fi 6E, Thunderbolt 4, Bluetooth" }},
        { id: 3, name: "AirPods Pro 2", price: 225, img: "images/Iphones products/Airpods pro 2.jpg", desc: "AirPods Pro 2 from Apple delivers top-tier performance in the accessory category.", specs: { "Type": "In-ear", "Connection": "Bluetooth 5.3", "Features": "Active Noise Cancellation", "Battery": "Up to 6 hours", "Compatibility": "Apple Devices", "Warranty": "1 Year" }},
        { id: 4, name: "iPhone 14", price: 720, img: "images/Iphones products/Iphone 14.jpg", desc: "iPhone 14 from Apple delivers top-tier performance in the phone category.", specs: { "Display": "6.1\" OLED", "Processor": "A15 Bionic", "RAM": "6GB", "Storage": "256GB", "Camera": "Dual 12MP", "Battery": "3279mAh", "Connectivity": "5G, Wi-Fi 6, Bluetooth 5.3" }},
        { id: 5, name: "MacBook Pro 16", price: 2430, img: "images/Iphones products/Macbook Pro 16.jpg", desc: "MacBook Pro 16\" from Apple delivers top-tier performance in the laptop category.", specs: { "Display": "16.2\" Retina XDR", "Processor": "Apple M2 Pro", "RAM": "16GB", "Storage": "1TB SSD", "Battery": "Up to 22 hrs", "Camera": "1080p FaceTime HD", "Connectivity": "Wi-Fi 6E, Thunderbolt 4" }},
        { id: 6, name: "Apple Magic Keyboard", price: 90, img: "images/Iphones products/Apple magic keyboard.jpg", desc: "Apple Magic Keyboard delivers a sleek, comfortable typing experience with long battery life.", specs: { "Type": "Bluetooth Wireless Keyboard", "Battery Life": "Up to 30 days", "Connection": "USB-C / Bluetooth", "Compatibility": "macOS, iPadOS", "Material": "Aluminum", "Warranty": "1 Year" }},
        { id: 7, name: "Galaxy Z Flip 5", price: 900, img: "images/Samsung products/Galaxy z flip 5.jpg", desc: "Galaxy Z Flip 5 from Samsung delivers top-tier performance in the phone category.", specs: { "Display": "6.7\" AMOLED Foldable", "Processor": "Snapdragon 8 Gen 2", "RAM": "8GB", "Storage": "256GB", "Camera": "12MP + 12MP", "Battery": "3700mAh", "Connectivity": "5G, Wi-Fi 6E, Bluetooth 5.3" }},
        { id: 8, name: "Galaxy Book2 360", price: 1080, img: "images/Samsung products/Galaxy book 2 360.jpg", desc: "Galaxy Book2 360 from Samsung delivers top-tier performance in the laptop category.", specs: { "Display": "13.3\" Super AMOLED Touch", "Processor": "Intel Core i7 12th Gen", "RAM": "16GB", "Storage": "512GB SSD", "Battery": "Up to 21 hrs", "Camera": "FHD Webcam", "Connectivity": "Wi-Fi 6E, Thunderbolt 4, USB-C" }},
        { id: 9, name: "Samsung Wireless Charger Duo", price: 80, img: "images/Samsung products/Samsung wireless Charger duo.jpg", desc: "Samsung Wireless Charger Duo supports fast wireless charging for phone and watch simultaneously.", specs: { "Type": "Wireless Charging Pad", "Power": "15W Fast Charging", "Connection": "USB-C", "Compatibility": "Qi-enabled Devices", "Material": "Plastic", "Warranty": "1 Year" }},
        { id: 10, name: "SmartThings Cam", price: 80, img: "images/Samsung products/Smartthings cam.jpg", desc: "SmartThings Cam offers 1080p live streaming, night vision, and two-way audio with SmartThings integration.", specs: { "Device Type": "Security Camera", "Voice Assistant": "Google Assistant, Alexa", "Resolution": "1080p HD", "Control": "SmartThings App", "Power": "USB-C", "Connectivity": "Wi-Fi, Bluetooth" }},
        { id: 11, name: "Galaxy Watch + Buds Bundle", price: 450, img: "images/Samsung products/Galaxy watch+ buds bundle.jpg", desc: "This Samsung deal includes Galaxy Watch 6 and Galaxy Buds 2 Pro at a discounted combo price.", specs: { "Included": "Galaxy Watch 6 + Buds 2 Pro", "Discount": "20%", "Limited Offer": "Yes", "Warranty": "1 Year", "Support": "24/7 Support", "Availability": "In Stock" }},
        { id: 12, name: "Samsung Smart Air Purifier AX90", price: 450, img: "images/Samsung products/Samsung smart air purifier.jpg", desc: "Samsung Smart Air Purifier AX90 provides multi-layer purification and real-time air quality monitoring.", specs: { "Device Type": "Air Purifier", "Coverage": "Up to 60m²", "Filtration": "Multi-layer HEPA + Carbon Filter", "Control": "SmartThings App, Touch Panel", "Noise Level": "21~50 dB", "Connectivity": "Wi-Fi, SmartThings, Alexa" }},
        { id: 13, name: "Lumia 950 XL", price: 270, img: "images/microsoft products/Lumia 950 XL.jpeg", desc: "Lumia 950 XL is a Windows-powered smartphone with a rich OLED display and Continuum support.", specs: { "Display": "5.7\" AMOLED", "Processor": "Snapdragon 810", "RAM": "3GB", "Storage": "32GB (Expandable)", "Camera": "20MP ZEISS Optics", "Battery": "3340mAh", "Connectivity": "4G LTE, Wi-Fi, USB-C" }},
        { id: 14, name: "Surface Pro 9", price: 1440, img: "images/microsoft products/Surface Pro 9.jpg", desc: "Surface Pro 9 is a versatile 2-in-1 laptop tablet with a detachable keyboard and high-res touch display.", specs: { "Display": "13\" PixelSense Touch", "Processor": "Intel Core i7 12th Gen", "RAM": "16GB", "Storage": "512GB SSD", "Battery": "Up to 15 hrs", "Camera": "1080p front + rear", "Connectivity": "Thunderbolt 4, Wi-Fi 6E" }},
        { id: 15, name: "Microsoft Arc Mouse", price: 70, img: "images/microsoft products/Microsoft Arc Mouse.jpg", desc: "Microsoft Arc Mouse is ultra-portable and designed to snap flat for easy travel.", specs: { "Type": "Bluetooth Mouse", "Battery Life": "6 Months", "Connection": "Bluetooth 5.0", "Compatibility": "Windows 10/11, macOS", "Material": "Plastic", "Warranty": "1 Year" }},
        { id: 16, name: "Surface Smart Thermostat", price: 115, img: "images/microsoft products/Surface Smart Thermostat.jpg", desc: "Smart thermostat by Microsoft with AI-based temperature control and mobile app integration.", specs: { "Device Type": "Smart Thermostat", "Voice Assistant": "Cortana, Alexa", "Control": "App, Voice, Touchscreen", "Power": "C-Wire / Battery Backup", "Connectivity": "Wi-Fi, Bluetooth", "Resolution": "Color LCD" }},
        { id: 17, name: "Surface Laptop + Headset Kit", price: 990, img: "images/microsoft products/Surface Laptop + Headset Kit.jpg", desc: "Combo pack including Microsoft Surface Laptop Go and Surface Headphones 2 at a discounted price.", specs: { "Included": "Surface Laptop Go + Surface Headphones 2", "Discount": "25%", "Limited Offer": "Yes", "Warranty": "1 Year", "Support": "Premium Microsoft Support", "Availability": "Online Exclusive" }},
        { id: 18, name: "Microsoft Surface Cam Indoor", price: 160, img: "images/microsoft products/Microsoft Surface Cam Indoor.jpg", desc: "Microsoft Surface Cam Indoor offers 1080p real-time monitoring, motion alerts, and privacy controls.", specs: { "Device Type": "Indoor Security Camera", "Voice Assistant": "Cortana, Alexa", "Resolution": "1080p HD", "Control": "Microsoft Home App, Voice", "Power": "USB-C / Battery Backup", "Connectivity": "Wi-Fi, Bluetooth" }},
        { id: 19, name: "Lenovo Legion Phone Duel 2", price: 630, img: "images/Lenovo products/Lenovo Legion Phone Duel 2.jpg", desc: "Gaming powerhouse phone with dual batteries, shoulder triggers, and a pop-up camera.", specs: { "Display": "6.92\" AMOLED 144Hz", "Processor": "Snapdragon 888", "RAM": "12GB", "Storage": "256GB", "Camera": "64MP + 16MP, 44MP Front", "Battery": "5500mAh Dual-Cell", "Connectivity": "5G, Wi-Fi 6, Bluetooth 5.2" }},
        { id: 20, name: "Lenovo ThinkPad X1 Carbon Gen 11", price: 1820, img: "images/Lenovo products/Lenovo ThinkPad X1 Carbon Gen 11.jpg", desc: "Ultra-light premium business laptop with carbon fiber build and MIL-STD-810H durability.", specs: { "Display": "14\" 2.8K OLED", "Processor": "Intel Core i7 13th Gen", "RAM": "16GB LPDDR5", "Storage": "1TB SSD", "Battery": "Up to 15 hrs", "Camera": "1080p IR + Privacy Shutter", "Connectivity": "Wi-Fi 6E, Thunderbolt 4, HDMI" }},
        { id: 21, name: "Lenovo Yoga Mouse", price: 60, img: "images/Lenovo products/Lenovo Yoga Mouse.jpg", desc: "A dual-mode mouse that also functions as a remote control and presenter.", specs: { "Type": "Bluetooth + USB-A", "Battery Life": "Up to 1 Month", "Connection": "2.4GHz, Bluetooth 5.0", "Compatibility": "Windows, macOS", "Material": "ABS Plastic", "Warranty": "1 Year" }},
        { id: 22, name: "Lenovo Smart Clock Essential", price: 45, img: "images/Lenovo products/Lenovo Smart Clock Essential.jpg", desc: "Smart clock with LED display, Google Assistant, and nightlight for every bedside.", specs: { "Device Type": "Smart Clock", "Voice Assistant": "Google Assistant", "Resolution": "LED Time Display", "Control": "Voice, Buttons", "Power": "Wall Plug", "Connectivity": "Wi-Fi, Bluetooth" }},
        { id: 23, name: "Legion Gaming Bundle", price: 1440, img: "images/Lenovo products/Legion Gaming Bundle.jpg", desc: "Lenovo Legion laptop with RGB gaming mouse and mechanical keyboard — bundled for gamers.", specs: { "Included": "Legion 5i Laptop + RGB Mouse + Keyboard", "Discount": "20%", "Limited Offer": "Yes", "Warranty": "1 Year", "Support": "Lenovo Premium Care", "Availability": "Online Exclusive" }},
        { id: 24, name: "Lenovo Smart Frame", price: 360, img: "images/Lenovo products/Lenovo Smart Frame.jpg", desc: "Lenovo Smart Frame is a digital picture frame with a 21.5-inch display and gesture control for showcasing your best moments.", specs: { "Device Type": "Digital Smart Frame", "Display": "21.5\" Full HD IPS", "Control": "Gesture Control, Lenovo App", "Mounting": "Wall-Mountable, Magnetic Frame", "Storage": "Built-in 16GB", "Connectivity": "Wi-Fi, Bluetooth" }},
        { id: 25, name: "HP Elite x3", price: 315, img: "images/HP products/HP Elite x3.jpg", desc: "HP Elite x3 is a business-grade smartphone designed for continuity between mobile and desktop with Windows 10 Mobile.", specs: { "Display": "5.96\" AMOLED", "Processor": "Snapdragon 820", "RAM": "4GB", "Storage": "64GB (Expandable)", "Camera": "16MP Rear, 8MP Front", "Battery": "4150mAh", "Connectivity": "4G LTE, USB-C, Bluetooth 4.0" }},
        { id: 26, name: "HP Spectre x360", price: 1350, img: "images/HP products/HP Spectre x360.jpg", desc: "HP Spectre x360 is a sleek convertible laptop with touchscreen, 2-in-1 design, and long battery life.", specs: { "Display": "13.5\" OLED Touch", "Processor": "Intel Core i7 13th Gen", "RAM": "16GB", "Storage": "1TB SSD", "Battery": "Up to 17 hrs", "Camera": "5MP IR Webcam", "Connectivity": "Thunderbolt 4, Wi-Fi 6E" }},
        { id: 27, name: "HP Wireless Mouse X3000", price: 15, img: "images/HP products/HP Wireless Mouse X3000.jpg", desc: "Comfortable, reliable wireless mouse with up to 12 months of battery life and a modern shape.", specs: { "Type": "2.4GHz Wireless Optical Mouse", "Battery Life": "Up to 12 months", "Connection": "USB Nano Receiver", "Compatibility": "Windows, macOS, Chrome OS", "Material": "Textured Plastic", "Warranty": "1 Year" }},
        { id: 28, name: "HP Smart Tank Assistant", price: 260, img: "images/HP products/HP Smart Tank Assistant.jpg", desc: "All-in-one smart ink tank printer with wireless mobile printing and smart assistant compatibility.", specs: { "Device Type": "Smart Ink Tank Printer", "Resolution": "4800 x 1200 dpi", "Control": "HP Smart App, Voice", "Voice Assistant": "Alexa, Google Assistant", "Power": "AC", "Connectivity": "Wi-Fi, Bluetooth, USB" }},
        { id: 29, name: "HP Envy + Printer Bundle", price: 1000, img: "images/HP products/HP Envy + Printer Bundle.jpg", desc: "This bundle includes the powerful HP Envy laptop and Smart Tank 7001 printer at a value price.", specs: { "Included": "HP Envy Laptop + Smart Tank 7001", "Discount": "25%", "Limited Offer": "Yes", "Warranty": "1 Year", "Support": "HP Instant Ink & Smart App", "Availability": "Online & In-store" }},
        { id: 30, name: "HP Home Security Cam 360", price: 135, img: "images/HP products/HP Home Security Cam 360.jpg", desc: "The HP Home Security Cam 360 offers 360-degree monitoring, AI motion detection, and night vision for total peace of mind.", specs: { "Device Type": "Indoor Smart Security Camera", "Resolution": "1080p Full HD", "Features": "360° Pan, Night Vision, Motion Alerts", "Control": "HP Smart Home App, Voice Control", "Power": "USB-C / Wall Adapter", "Connectivity": "Wi-Fi, Alexa, Google Assistant" }},
        { id: 31, name: "Dell Streak Pro D43", price: 180, img: "images/Dell products/Dell Streak Pro D43.jpg", desc: "The Dell Streak Pro was an early high-res Android phone with a vivid Super AMOLED display, designed for business on the go.", specs: { "Display": "4.3\" Super AMOLED", "Processor": "Qualcomm Snapdragon S3", "RAM": "1GB", "Storage": "8GB (Expandable)", "Camera": "8MP Rear, 1.3MP Front", "Battery": "1520mAh", "Connectivity": "3G, Wi-Fi, Bluetooth 3.0" }},
        { id: 32, name: "DELL XPS 13 Plus", price: 1850, img: "images/Dell products/Dell XPS 13 Plus.jpg", desc: "The XPS 13 Plus is Dell’s premium ultraportable laptop with a seamless touch function row and minimalist design.", specs: { "Display": "13.4\" 3.5K OLED Touch", "Processor": "Intel Core i7 13th Gen", "RAM": "16GB LPDDR5", "Storage": "1TB SSD", "Battery": "Up to 13 hrs", "Camera": "720p IR Webcam", "Connectivity": "Thunderbolt 4, Wi-Fi 6E, USB-C" }},
        { id: 33, name: "Dell Premier Keyboard & Mouse KM7321W", price: 90, img: "images/Dell products/Dell Premier Wireless Keyboard and Mouse KM7321W.jpg", desc: "Sculpted wireless keyboard and mouse combo for productivity and seamless multi-device connectivity.", specs: { "Type": "Full-size Keyboard + Mouse Combo", "Battery Life": "Up to 36 Months", "Connection": "Bluetooth 5.0, 2.4GHz Wireless", "Compatibility": "Windows, macOS, Linux", "Special Features": "Multi-device pairing, Programmable Keys", "Warranty": "3 Years" }},
        { id: 34, name: "Dell Smart Desktop Dock", price: 230, img: "images/Dell products/Dell Smart Desktop Dock.jpg", desc: "Dell's intelligent dock powers your laptop and smart devices with multiple ports and Dell DisplayLink support.", specs: { "Device Type": "Universal USB-C Dock", "Ports": "2x HDMI, DisplayPort, USB-C, Ethernet", "Power Delivery": "Up to 130W", "Compatibility": "Dell, HP, Lenovo, Mac", "Special Features": "Smart Wake-on-LAN, Firmware Updates", "Connectivity": "Wi-Fi Pass-through, Bluetooth" }},
        { id: 35, name: "DELL Inspiron + Monitor Bundle", price: 810, img: "images/Dell products/Dell Inspiron + Monitor Bundle.jpg", desc: "This bundle includes a Dell Inspiron laptop and 24” Full HD monitor — perfect for remote work or school.", specs: { "Included": "Inspiron 15 Laptop + Dell 24” Monitor", "Discount": "30%", "Limited Offer": "Yes", "Warranty": "1 Year Onsite", "Support": "Premium Support Plus", "Availability": "Online Exclusive" }},
        { id: 36, name: "Dell Smart Monitor Hub", price: 500, img: "images/Dell products/Dell Smart Monitor Hub.jpg", desc: "Dell Smart Monitor Hub turns any compatible Dell monitor into a smart workstation with built-in voice assistant and device control.", specs: { "Device Type": "Smart Monitor Docking Hub", "Functions": "Device Charging, Voice Assistant, App Control", "Ports": "USB-C, HDMI, Ethernet, Audio Out", "Voice Assistant": "Alexa Built-in", "Power": "AC, 90W Output", "Connectivity": "Wi-Fi, Bluetooth, DisplayLink" }},
        { id: 37, name: "Logitech StreamCam", price: 150, img: "images/Logitech products/Logitech StreamCam.jpg", desc: "Designed for content creators, the Logitech StreamCam delivers crisp 1080p video at 60fps and USB-C connectivity.", specs: { "Device Type": "Streaming Webcam", "Resolution": "1080p at 60fps", "Mounting": "Tripod & Monitor Mount", "Connection": "USB-C", "Features": "AI Auto-Framing, Face Tracking", "Compatibility": "Windows, macOS" }},
        { id: 38, name: "Logitech Rugged Combo 4", price: 115, img: "images/Logitech products/Logitech Rugged Combo 4 Keyboard Case for iPad).jpg", desc: "Durable keyboard case for iPad with drop protection, Smart Connector support, and a built-in stand.", specs: { "Device Type": "Keyboard + Case for iPad", "Compatibility": "iPad 10th Gen", "Connection": "Apple Smart Connector", "Protection": "Drop Tested to 6 feet", "Extras": "Kickstand, Pencil Holder", "Material": "Polycarbonate + Silicone Rubber" }},
        { id: 39, name: "Logitech G Pro X 2 Lightspeed", price: 225, img: "images/Logitech products/Logitech G Pro X 2 Lightspeed Headset.jpg", desc: "High-performance wireless headset with 50mm Graphene drivers and detachable boom mic for pro-level gaming.", specs: { "Type": "Over-ear Wireless Gaming Headset", "Drivers": "50mm Graphene", "Mic": "Detachable Cardioid Mic", "Battery Life": "Up to 50 hours", "Connectivity": "Lightspeed, Bluetooth, 3.5mm", "Platform": "PC, PS5, Mac, Mobile" }},
        { id: 40, name: "Logitech Harmony Elite", price: 315, img: "images/Logitech products/Logitech Harmony Elite.jpg", desc: "Universal smart home remote with touch screen and full control over entertainment and smart devices.", specs: { "Device Type": "Universal Smart Remote", "Control": "Entertainment & Smart Home Devices", "Display": "Full-color Touchscreen", "Voice Assistant": "Alexa Integration", "Connection": "Wi-Fi, IR, Bluetooth", "Battery": "Rechargeable" }},
        { id: 41, name: "Logitech Creator Pack", price: 400, img: "images/Logitech products/Logitech Creator Pack (Deal).jpg", desc: "Bundle for creators including StreamCam, Blue Yeti Nano mic, and Litra Glow lighting kit at a discounted price.", specs: { "Included": "StreamCam + Yeti Nano Mic + Litra Glow", "Discount": "20%", "Limited Offer": "Yes", "Compatibility": "Windows/macOS", "Use Case": "Streaming, Podcasting, Content Creation", "Support": "1-Year Limited Warranty" }},
        { id: 42, name: "Logitech Circle View", price: 180, img: "images/Logitech products/Logitech Circle View.jpg", desc: "Logitech Circle View is a weatherproof smart security camera with Apple HomeKit Secure Video support and crisp 1080p streaming.", specs: { "Device Type": "Wired Home Security Camera", "Resolution": "1080p HD", "Viewing Angle": "180° Wide Field", "Night Vision": "Infrared up to 15ft", "Power": "USB-A / Wall Adapter", "Connectivity": "Wi-Fi, Apple HomeKit" }}
    ];

    // Function to get the product ID from the URL query string (e.g., ?id=1)
    function getProductIdFromURL() {
        const params = new URLSearchParams(window.location.search);
        return parseInt(params.get('id'), 10);
    }

    // Function to render the product details onto the page
    function renderProductDetail(product) {
        const detailContainer = document.getElementById('productDetail');

        // If no product is found, display a "not found" message
        if (!product) {
            detailContainer.innerHTML = `<div style="padding:2rem;width:100%;text-align:center;"><h2>Product not found.</h2><p>Please check the ID and try again.</p></div>`;
            return;
        }

        // Create HTML for the specification table rows
        let specRowsHTML = '';
        for (const [key, value] of Object.entries(product.specs)) {
            specRowsHTML += `<tr><th>${key}</th><td>${value}</td></tr>`;
        }

        // Construct the full HTML for the product detail section
        detailContainer.innerHTML = `
            <div class="detail-img">
                <img src="${product.img}" alt="${product.name}" onerror="this.onerror=null;this.src='https://placehold.co/320x340/f3f4f6/72757e?text=Image+Not+Found';">
            </div>
            <div class="detail-info">
                <div class="detail-title">${product.name}</div>
                <div class="detail-price">$${product.price.toLocaleString()}</div>
                <div class="detail-desc">${product.desc}</div>
                <table class="spec-table"><tbody>${specRowsHTML}</tbody></table>
                <div class="detail-actions">
                    <button class="btn btn-cart" id="addToCartBtn"><i class="fa fa-cart-plus"></i> Add to Cart</button>
                    <button class="btn btn-buy" id="buyNowBtn"><i class="fa fa-bolt"></i> Buy Now</button>
                </div>
            </div>
        `;
        
        // --- Add Event Listeners for Buttons ---

        // "Add to Cart" button: adds the item ID to the 'cart' in localStorage and redirects to cart.html
        document.getElementById('addToCartBtn').addEventListener('click', function() {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            // Avoid adding duplicates
            if (!cart.includes(product.id)) {
                cart.push(product.id);
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            // Redirect to cart page
            window.location.href = 'cart.html';
        });

        document.getElementById('buyNowBtn').addEventListener('click', function() {
    const phoneNumber = '2547718447132'; 
    const message = `Hello, I'm interested in buying this product:\n\nName: ${product.name}\nPrice: ${product.price}\nProduct ID: ${product.id}`;
    
    const whatsappURL = `https://wa.me/${+254718447132}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
});

    }

    // --- Initial Page Load ---
    // This function runs when the page is first loaded.
    (function initializePage() {
        const productId = getProductIdFromURL();
        const product = products.find(p => p.id === productId);
        renderProductDetail(product);
    })();
    
});

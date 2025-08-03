document.addEventListener('DOMContentLoaded', function() {
    // Everything is wrapped inside this event listener

    // Theme toggle logic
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

    (function() {
        const saved = localStorage.getItem('theme');
        if (saved) setTheme(saved);
        else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
    })();

    themeToggle.addEventListener('click', () => {
        setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
    });

    // Product data (add category for filtering)
    const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        price: 1170,
        img: "images/Iphones products/Iphone 15 pro Max.jpg",
        category: "apple"
    },
    {
        id: 2,
        name: "Macbook Air M3",
        price: 1350,
        img: "images/Iphones products/Mac book AM3.jpg",
        category: "apple"
    },
     {
  id: 3,
  name: "Airpods pro 2",
  price: 225,
  img: "images/Iphones products/Airpods pro 2.jpg",
  category: "apple"
},
{
  id: 4,
  name: "Iphone 14",
  price: 720,
  img: "images/Iphones products/Iphone 14.jpg",
  category: "apple"
},
{
  id: 5,
  name: "Macbbook Pro 16",
  price: 2430,
  img: "images/Iphones products/Macbook Pro 16.jpg",
  category: "apple"
},
{
  id: 6,
  name: "Apple Magic Keyboard",
  price: 90,
  img: "images/Iphones products/Apple magic keyboard.jpg",
  category: "apple"
},
{
  id: 7,
  name: "Galaxy Z Flip 5",
  price: 900,
  img: "images/Samsung products/Galaxy z flip 5.jpg",
  category: "samsung"
},
{
  id: 8,
  name: "Galaxy Book2 360",
  price: 1080,
  img: "images/Samsung products/Galaxy book 2 360.jpg",
  category: "samsung"
},
{
  id: 9,
  name: "Samsung Wireless Charger Duo",
  price: 80,
  img: "images/Samsung products/Samsung wireless Charger duo.jpg",
  category: "samsung"
},
{
  id: 10,
  name: "SmartThings Cam",
  price: 80,
  img: "images/Samsung products/Smartthings cam.jpg",
  category: "samsung"
},
{
  id: 11,
  name: "Galaxy Watch + Buds Bundle",
  price: 450,
  img: "images/Samsung products/Galaxy watch+ buds bundle.jpg",
  category: "samsung"
},
{
  id: 12,
  name: "Samsung Smart Air Purifier AX90",
  price: 450,
  img: "images/Samsung products/Samsung smart air purifier.jpg",
  category: "samsung"
},
{
  id: 13,
  name: "Lumia 950 XL",
  price: 270,
  img: "images/microsoft products/Lumia 950 XL.jpeg",
  category: "microsoft"
},
{
  id: 14,
  name: "Surface Pro 9",
  price: 1440,
  img: "images/microsoft products/Surface Pro 9.jpg",
  category: "microsoft"
},
{
  id: 15,
  name: "Microsoft Arc Mouse",
  price: 70,
  img: "images/microsoft products/Microsoft Arc Mouse.jpg",
  category: "microsoft"
},
{
  id: 16,
  name: "Surface Smart Thermostat",
  price: 115,
  img: "images/microsoft products/Surface Smart Thermostat.jpg",
  category: "microsoft"
},
{
  id: 17,
  name: "Surface Laptop + Headset Kit",
  price: 990,
  img: "images/microsoft products/Surface Laptop + Headset Kit.jpg",
  category: "microsoft"
},
{
  id: 18,
  name: "Microsoft Surface Cam Indoor",
  price: 160,
  img: "images/microsoft products/Microsoft Surface Cam Indoor.jpg",
  category: "microsoft"
},
{
  id: 19,
  name: "Lenovo Legion Phone Duel 2",
  price: 630,
  img: "images/lenovo products/Lenovo Legion Phone Duel 2.jpg",
  category: "lenovo"
},
{
  id: 20,
  name: "Lenovo ThinkPad X1 Carbon Gen 11",
  price: 1820,
  img: "images/lenovo products/lenovo thinkpad x1 carbon gen 11.jpg",
  category: "lenovo"
},
{
  id: 21,
  name: "Lenovo Yoga Mouse",
  price: 60,
  img: "images/lenovo products/Lenovo Yoga Mouse.jpg",
  category: "lenovo"
},
{
  id: 22,
  name: "Lenovo Smart Clock Essential",
  price: 45,
  img: "images/lenovo products/Lenovo Smart Clock Essential.jpg",
  category: "lenovo"
},
{
  id: 23,
  name: "Legion Gaming Bundle",
  price: 1440,
  img: "images/lenovo products/Legion Gaming Bundle.jpg",
  category: "lenovo"
},
{
  id: 24,
  name: "Lenovo Smart Frame",
  price: 360,
  img: "images/lenovo products/Lenovo Smart Frame.jpg",
  category: "lenovo"
},
{
  id: 25,
  name: "HP Elite x3",
  price: 315,
  img: "images/Hp products/HP Elite x3.jpg",
  category: "hp"
},
{
  id: 26,
  name: "HP Spectre x360",
  price: 1350,
  img: "images/Hp products/HP Spectre x360.jpg",
  category: "hp"
},
{
  id: 27,
  name: "HP Wireless Mouse X3000",
  price: 15,
  img: "images/Hp products/HP Wireless Mouse X3000.jpg",
  category: "hp"
},
{
  id: 28,
  name: "HP Smart Tank Assistant",
  price: 260,
  img: "images/Hp products/HP Smart Tank Assistant.jpg",
  category: "hp"
},
{
  id: 29,
  name: "HP Envy + Printer Bundle",
  price: 1000,
  img: "images/Hp products/HP Envy + Printer Bundle.jpg",
  category: "hp"
},
{
  id: 30,
  name: "HP Home Security Cam 360",
  price: 135,
  img: "images/Hp products/HP Home Security Cam 360.jpg",
  category: "hp"
},
{
  id: 31,
  name: "Dell Streak Pro D43",
  price: 180,
  img: "images/Dell products/Dell Streak Pro D43.jpg",
  category: "dell"
},
{
  id: 32,
  name: "DELL XPS 13 Plus",
  price: 1850,
  img: "images/Dell products/Dell XPS 13 Plus.jpg",
  category: "dell"
},
{
  id: 33,
  name: "Dell Premier Keyboard & Mouse KM7321W",
  price: 90,
  img: "images/Dell products/Dell Premier Wireless Keyboard and Mouse KM7321W.jpg",
  category: "dell"
},
{
  id: 34,
  name: "Dell Smart Desktop Dock",
  price: 230,
  img: "images/Dell products/Dell Smart Desktop Dock.jpg",
  category: "dell"
},
{
  id: 35,
  name: "DELL Inspiron + Monitor Bundle",
  price: 810,
  img: "images/Dell products/Dell Inspiron + Monitor Bundle.jpg",
  category: "dell"
},
{
  id: 36,
  name: "Dell Smart Monitor Hub",
  price: 500,
  img: "images/Dell products/Dell Smart Monitor Hub.jpg",
  category: "dell"
},
{
  id: 37,
  name: "Logitech StreamCam",
  price: 150,
  img: "images/Logitech products/Logitech StreamCam.jpg",
  category: "logitech"
},
{
  id: 38,
  name: "Logitech Rugged Combo 4",
  price: 115,
  img: "images/Logitech products/Logitech Rugged Combo 4 Keyboard Case for iPad).jpg",
  category: "logitech"
},
{
  id: 39,
  name: "Logitech G Pro X 2 Lightspeed",
  price: 225,
  img: "images/Logitech products/Logitech G Pro X 2 Lightspeed Headset.jpg",
  category: "logitech"
},
{
  id: 40,
  name: "Logitech Harmony Elite",
  price: 315,
  img: "images/Logitech products/Logitech Harmony Elite.jpg",
  category: "logitech"
},
    {
        id: 41,
        name: "Logitech Creator Pack",
        price: 400,
        img: "images/Logitech products/Logitech Creator Pack (Deal).jpg",
        category: "logitech"
    },
    {
        id: 42,
        name: "Logitech Circle View",
        price: 180,
        img: "images/Logitech products/Logitech Circle View.jpg",
        category: "logitech"
    }
    ];

    // Render products dynamically
    function renderProducts(list) {
        const grid = document.getElementById('productsGrid');
        grid.innerHTML = '';
        if (list.length === 0) {
            grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:1.2rem;">No products found.</div>';
            return;
        }
        for (const p of list) {
            grid.innerHTML += `
            <div class="product-card">
              <img src="${p.img}" alt="${p.name}" class="product-img">
              <div class="product-name">${p.name}</div>
              <div class="product-price">$${p.price}</div>
              <a href="product-detail.html?id=${p.id}" class="product-link">View Details</a>
            </div>
            `;
        }
    }

    function filterAndSortProducts() {
        const cat = document.getElementById('categorySelect').value;
        const sort = document.getElementById('sortSelect').value;
        let filtered = products.slice();
        if (cat !== 'all') filtered = filtered.filter(p => p.category === cat);
        switch (sort) {
            case 'price-asc': filtered.sort((a,b)=>a.price-b.price); break;
            case 'price-desc': filtered.sort((a,b)=>b.price-a.price); break;
            case 'name-asc': filtered.sort((a,b)=>a.name.localeCompare(b.name)); break;
            case 'name-desc': filtered.sort((a,b)=>b.name.localeCompare(a.name)); break;
        }
        renderProducts(filtered);
    }

    document.getElementById('categorySelect').addEventListener('change', filterAndSortProducts);
    document.getElementById('sortSelect').addEventListener('change', filterAndSortProducts);

    // Initial render
    renderProducts(products);

});
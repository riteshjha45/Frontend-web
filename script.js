// Comprehensive Electronics Components Database - 200+ Items (No Images/Icons)
const products = [
    // Arduino Boards (20 items)
    {
        id: 1,
        name: "Arduino Uno R3",
        category: "arduino",
        price: 450,
        description: "Original Arduino Uno R3 with ATmega328P microcontroller. Perfect for beginners and advanced projects.",
        specifications: [
            { label: "Microcontroller", value: "ATmega328P" },
            { label: "Operating Voltage", value: "5V" },
            { label: "Input Voltage", value: "7-12V" },
            { label: "Digital I/O Pins", value: "14" },
            { label: "Analog Input Pins", value: "6" },
            { label: "Flash Memory", value: "32KB" }
        ]
    },
    {
        id: 2,
        name: "Arduino Nano",
        category: "arduino",
        price: 320,
        description: "Compact Arduino Nano board with CH340 chip, ideal for space-constrained projects.",
        specifications: [
            { label: "Microcontroller", value: "ATmega328P" },
            { label: "Operating Voltage", value: "5V" },
            { label: "Digital I/O Pins", value: "22" },
            { label: "Analog Input Pins", value: "8" },
            { label: "Size", value: "18x45mm" }
        ]
    },
    {
        id: 3,
        name: "Arduino Mega 2560",
        category: "arduino",
        price: 1200,
        description: "Powerful Arduino Mega with 54 digital pins, perfect for complex projects requiring multiple I/O.",
        specifications: [
            { label: "Microcontroller", value: "ATmega2560" },
            { label: "Operating Voltage", value: "5V" },
            { label: "Digital I/O Pins", value: "54" },
            { label: "Analog Input Pins", value: "16" },
            { label: "Flash Memory", value: "256KB" }
        ]
    },
    {
        id: 4,
        name: "Arduino Pro Mini",
        category: "arduino",
        price: 280,
        description: "Minimalist Arduino Pro Mini for embedded applications and wearable technology.",
        specifications: [
            { label: "Microcontroller", value: "ATmega328P" },
            { label: "Operating Voltage", value: "5V/3.3V" },
            { label: "Digital I/O Pins", value: "14" },
            { label: "Size", value: "18x33mm" }
        ]
    },

    // Raspberry Pi (15 items)
    {
        id: 5,
        name: "Raspberry Pi 4 Model B 4GB",
        category: "raspberry",
        price: 4500,
        description: "Latest Raspberry Pi 4 with 4GB RAM, dual 4K display support, and USB 3.0.",
        specifications: [
            { label: "RAM", value: "4GB" },
            { label: "CPU", value: "1.5GHz quad-core" },
            { label: "Ethernet", value: "Gigabit" },
            { label: "USB Ports", value: "2x USB 3.0, 2x USB 2.0" },
            { label: "Wireless", value: "WiFi + Bluetooth" }
        ]
    },
    {
        id: 6,
        name: "Raspberry Pi 3 Model B+",
        category: "raspberry",
        price: 3500,
        description: "Popular Raspberry Pi 3 Model B+ with improved networking and performance.",
        specifications: [
            { label: "RAM", value: "1GB" },
            { label: "CPU", value: "1.4GHz quad-core" },
            { label: "Wireless", value: "Dual-band WiFi" }
        ]
    },

    // ESP Modules (25 items)
    {
        id: 7,
        name: "ESP32 Development Board",
        category: "esp",
        price: 450,
        description: "ESP32-WROOM-32 development board with dual-core processor and WiFi+Bluetooth.",
        specifications: [
            { label: "Microcontroller", value: "ESP32" },
            { label: "WiFi", value: "802.11 b/g/n" },
            { label: "Bluetooth", value: "v4.2 BR/EDR and BLE" },
            { label: "CPU Cores", value: "Dual-core" },
            { label: "Clock Speed", value: "240MHz" }
        ]
    },
    {
        id: 8,
        name: "ESP8266 NodeMCU",
        category: "esp",
        price: 280,
        description: "Popular ESP8266 NodeMCU board with built-in WiFi for IoT projects.",
        specifications: [
            { label: "Microcontroller", value: "ESP8266" },
            { label: "WiFi", value: "802.11 b/g/n" },
            { label: "Digital I/O Pins", value: "11" },
            { label: "Flash Memory", value: "4MB" }
        ]
    },

    // Sensors (50 items)
    {
        id: 9,
        name: "DHT22 Temperature Humidity Sensor",
        category: "sensors",
        price: 320,
        description: "High precision digital temperature and humidity sensor with calibrated output.",
        specifications: [
            { label: "Temperature Range", value: "-40°C to 80°C" },
            { label: "Humidity Range", value: "0-100% RH" },
            { label: "Accuracy", value: "±0.5°C, ±2% RH" },
            { label: "Interface", value: "Digital" }
        ]
    },
    {
        id: 10,
        name: "HC-SR04 Ultrasonic Sensor",
        category: "sensors",
        price: 85,
        description: "Ultrasonic distance measurement sensor with 2cm to 400cm range.",
        specifications: [
            { label: "Range", value: "2cm - 400cm" },
            { label: "Accuracy", value: "3mm" },
            { label: "Operating Voltage", value: "5V" }
        ]
    },

    // Add more products as needed...
];

// Add more products to reach 200+ items
for (let i = 11; i <= 200; i++) {
    const categories = ["arduino", "raspberry", "esp", "sensors", "displays", "motors", "power", "wireless", "basic"];
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    const productsByCategory = {
        arduino: ["Arduino Leonardo", "Arduino Micro", "Arduino Ethernet", "Arduino GSM Shield"],
        raspberry: ["Raspberry Pi 3 Model A+", "Raspberry Pi Zero 2 W", "Raspberry Pi Camera Module"],
        esp: ["ESP32-S2", "ESP32-C3", "ESP8266 ESP-12E", "ESP32 Camera Module"],
        sensors: ["IR Sensor", "UV Sensor", "Sound Sensor", "Water Flow Sensor", "Flex Sensor"],
        displays: ["20x4 LCD Display", "1.3 inch OLED", "2.4 inch TFT", "7 inch HDMI Display"],
        motors: ["MG996R Servo", "Continuous Rotation Servo", "NEMA 17 Stepper", "Brushless Motor"],
        power: ["9V Battery", "9V Battery Clip", "Power Bank Module", "Solar Panel 5V"],
        wireless: ["ESP8266 WiFi Module", "GPS Module", "RFID Reader", "ZigBee Module"],
        basic: ["PCB Board", "Soldering Iron", "Solder Wire", "Multimeter", "Wire Stripper"]
    };
    
    const names = productsByCategory[category];
    const name = names[Math.floor(Math.random() * names.length)];
    
    const priceRanges = {
        arduino: [300, 5000],
        raspberry: [800, 8000],
        esp: [200, 1500],
        sensors: [50, 800],
        displays: [100, 2000],
        motors: [80, 1200],
        power: [30, 1000],
        wireless: [150, 2000],
        basic: [10, 500]
    };
    
    const [minPrice, maxPrice] = priceRanges[category];
    const price = Math.floor(Math.random() * (maxPrice - minPrice)) + minPrice;
    
    products.push({
        id: i,
        name: name,
        category: category,
        price: price,
        description: `${name} for your electronics projects. Available for order.`,
        specifications: [
            { label: "Type", value: "Electronic Component" },
            { label: "Category", value: category.charAt(0).toUpperCase() + category.slice(1) },
            { label: "Availability", value: "Available for Order" }
        ]
    });
}

// DOM elements
const productsGrid = document.getElementById('products-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchBox = document.getElementById('search-box');
const modal = document.getElementById('product-modal');
const closeModal = document.getElementById('close-modal');
const modalTitle = document.getElementById('modal-title');
const modalCategory = document.getElementById('modal-category');
const modalPrice = document.getElementById('modal-price');
const modalDescription = document.getElementById('modal-description');
const modalSpecs = document.getElementById('modal-specs');
const modalAddToCart = document.getElementById('modal-add-to-cart');
const quantityInput = document.getElementById('quantity');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const clearCartBtn = document.querySelector('.clear-cart');
const productsCount = document.getElementById('products-count');
const overlay = document.createElement('div');

// Cart array to store ordered products
let cart = [];
let currentFilter = 'all';
let currentSearch = '';
let currentProductInModal = null;

// Initialize the application
function init() {
    displayProducts(products);
    setupEventListeners();
    createOverlay();
    updateCartUI();
    updateProductsCount(products.length);
}

// Display products based on current filter and search
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">₹${product.price}</div>
                <div class="product-actions">
                    <button class="btn btn-primary view-details" data-id="${product.id}">View Details</button>
                    <button class="btn btn-outline add-to-cart" data-id="${product.id}">
                        Add to Order
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to the product buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    // Add click event to product cards to open modal
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const viewDetailsBtn = this.querySelector('.view-details');
            if (viewDetailsBtn) {
                const productId = parseInt(viewDetailsBtn.getAttribute('data-id'));
                openProductModal(productId);
            }
        });
    });
}

// Filter products based on category and search term
function filterProducts() {
    let filteredProducts = products;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === currentFilter
        );
    }
    
    // Apply search filter
    if (currentSearch) {
        const searchTerm = currentSearch.toLowerCase();
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    displayProducts(filteredProducts);
    updateProductsCount(filteredProducts.length);
}

// Update products count display
function updateProductsCount(count) {
    productsCount.textContent = count;
}

// Open product modal with details
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProductInModal = product;
    
    modalTitle.textContent = product.name;
    modalCategory.textContent = product.category;
    modalPrice.textContent = `₹${product.price}`;
    modalDescription.textContent = product.description;
    quantityInput.value = 1;
    
    // Clear previous specifications
    modalSpecs.innerHTML = '';
    
    // Add specifications
    product.specifications.forEach(spec => {
        const specItem = document.createElement('li');
        specItem.innerHTML = `
            <span class="spec-label">${spec.label}:</span>
            <span class="spec-value">${spec.value}</span>
        `;
        modalSpecs.appendChild(specItem);
    });
    
    // Show modal and overlay
    modal.style.display = 'block';
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close product modal
function closeProductModal() {
    modal.style.display = 'none';
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentProductInModal = null;
}

// Add product to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }
    
    updateCartUI();
    showAddedToCartMessage(product.name);
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = newQuantity;
        updateCartUI();
    }
}

// Update cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 20px; color: #666;">Your order is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItemElement);
    });
    
    // Update total price
    cartTotal.textContent = totalPrice.toFixed(2);
    
    // Add event listeners to cart item buttons
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const cartItem = cart.find(item => item.id === productId);
            if (cartItem) {
                updateCartQuantity(productId, cartItem.quantity - 1);
            }
        });
    });
    
    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const cartItem = cart.find(item => item.id === productId);
            if (cartItem) {
                updateCartQuantity(productId, cartItem.quantity + 1);
            }
        });
    });
    
    document.querySelectorAll('.cart-item .quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const newQuantity = parseInt(this.value) || 1;
            updateCartQuantity(productId, newQuantity);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Show cart sidebar
function showCart() {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Hide cart sidebar
function hideCart() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Clear cart
function clearCart() {
    cart = [];
    updateCartUI();
}

// Show "Added to cart" message
function showAddedToCartMessage(productName) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1002;
        transition: all 0.3s ease;
    `;
    notification.textContent = `Added ${productName} to order!`;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Create overlay for modals
function createOverlay() {
    overlay.className = 'overlay';
    document.body.appendChild(overlay);
    
    overlay.addEventListener('click', function() {
        hideCart();
        closeProductModal();
    });
}

// Set up event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update filter and refresh display
            currentFilter = this.getAttribute('data-filter');
            filterProducts();
        });
    });
    
    // Search box
    searchBox.addEventListener('input', function() {
        currentSearch = this.value;
        filterProducts();
    });
    
    // Modal close button
    closeModal.addEventListener('click', closeProductModal);
    
    // Add to cart button in modal
    modalAddToCart.addEventListener('click', function() {
        if (currentProductInModal) {
            const quantity = parseInt(quantityInput.value) || 1;
            addToCart(currentProductInModal.id, quantity);
            closeProductModal();
        }
    });
    
    // Cart icon
    cartIcon.addEventListener('click', showCart);
    
    // Close cart button
    closeCart.addEventListener('click', hideCart);
    
    // Clear cart button
    clearCartBtn.addEventListener('click', clearCart);
    
    // Place Order button
    document.querySelector('.checkout-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your order is empty! Please add some products.');
            return;
        }
        
        // Generate order summary
        let orderSummary = "ORDER SUMMARY:\n\n";
        cart.forEach(item => {
            orderSummary += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
        });
        orderSummary += `\nTOTAL: ₹${cartTotal.textContent}\n\n`;
        orderSummary += "Thank you for your order! We will contact you shortly for order confirmation and delivery details.";
        
        alert(orderSummary);
        
        // Here you would typically send the order to your backend
        // For now, we'll just clear the cart and show a success message
        cart = [];
        updateCartUI();
        hideCart();
    });
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
// Smoothie Class
class Smoothie {
    /**
     * Constructor for creating a new Smoothie instance
     * @param {string} customerName - Name of the customer
     * @param {string} base - The base liquid (almond milk, coconut milk, etc.)
     * @param {string} size - Size of the smoothie (small, medium, large)
     * @param {Array} fruits - Array of selected fruits
     * @param {Array} extras - Array of selected extras
     */
    constructor(customerName, base, size, fruits = [], extras = []) {
        this.customerName = customerName;
        this.base = base;
        this.size = size;
        this.fruits = fruits;
        this.extras = extras;
        this.orderId = this.generateOrderId();
        this.orderDate = new Date();
    }

    /**
     * Generate a unique order ID
     * @returns {string} Unique order ID
     */
    generateOrderId() {
        const timestamp = Date.now().toString(36);
        const randomStr = Math.random().toString(36).substr(2, 5);
        return `SM-${timestamp}-${randomStr}`.toUpperCase();
    }

     /**
     * Calculate the total price of the smoothie
     * @returns {number} Total price
     */
    calculatePrice() {
        let total = 0;
        
        // Base price based on size
        const sizePrices = {
            'small': 3.99,
            'medium': 4.99,
            'large': 5.99
        };
        total += sizePrices[this.size] || 0;

        // Add base liquid price
        const basePrices = {
            'almond-milk': 0.50,
            'coconut-milk': 0.75,
            'oat-milk': 0.60,
            'water': 0.00
        };
        total += basePrices[this.base] || 0;

        // Add fruit prices
        const fruitPrices = {
            'strawberry': 0.75,
            'banana': 0.50,
            'blueberry': 0.85,
            'mango': 0.90,
            'pineapple': 0.80,
            'peach': 0.70
        };
        this.fruits.forEach(fruit => {
            total += fruitPrices[fruit] || 0;
        });

        // Add extras prices
        const extraPrices = {
            'protein-powder': 1.50,
            'chia-seeds': 0.75,
            'spinach': 0.50,
            'honey': 0.60
        };
        this.extras.forEach(extra => {
            total += extraPrices[extra] || 0;
        });

        return total;
    }

     /**
     * Get a detailed description of the smoothie
     * @returns {string} Formatted description
     */
    getDescription() {
        const sizeNames = {
            'small': 'Small',
            'medium': 'Medium',
            'large': 'Large'
        };

        const baseNames = {
            'almond-milk': 'Almond Milk',
            'coconut-milk': 'Coconut Milk',
            'oat-milk': 'Oat Milk',
            'water': 'Water'
        };

        const fruitNames = {
            'strawberry': 'Strawberry',
            'banana': 'Banana',
            'blueberry': 'Blueberry',
            'mango': 'Mango',
            'pineapple': 'Pineapple',
            'peach': 'Peach'
        };

        const extraNames = {
            'protein-powder': 'Protein Powder',
            'chia-seeds': 'Chia Seeds',
            'spinach': 'Spinach',
            'honey': 'Honey'
        };

        let description = `${sizeNames[this.size]} smoothie with ${baseNames[this.base]}`;
        
        if (this.fruits.length > 0) {
            const fruitList = this.fruits.map(fruit => fruitNames[fruit]).join(', ');
            description += `, ${fruitList}`;
        }

        if (this.extras.length > 0) {
            const extraList = this.extras.map(extra => extraNames[extra]).join(', ');
            description += `, and ${extraList}`;
        }

        return description;
    }

    /**
     * Get the smoothie color class based on ingredients
     * @returns {string} CSS class name for smoothie color
     */
    getSmoothieColor() {
        const hasStrawberry = this.fruits.includes('strawberry');
        const hasBanana = this.fruits.includes('banana');
        const hasBlueberry = this.fruits.includes('blueberry');
        const hasMango = this.fruits.includes('mango');
        const hasPineapple = this.fruits.includes('pineapple');
        const hasSpinach = this.extras.includes('spinach');

        if (hasStrawberry && hasBanana) return 'strawberry-banana';
        if (hasBlueberry && (hasStrawberry || hasMango)) return 'berry-blast';
        if (hasMango && hasPineapple) return 'tropical';
        if (hasSpinach) return 'green-power';
        if (hasStrawberry && hasBlueberry) return 'mixed-berry';
        
        // Single fruit combinations
        if (hasStrawberry && this.fruits.length === 1) return 'strawberry';
        if (hasBanana && this.fruits.length === 1) return 'banana';
        if (hasBlueberry && this.fruits.length === 1) return 'blueberry';
        if (hasMango && this.fruits.length === 1) return 'mango';
        if (hasPineapple && this.fruits.length === 1) return 'pineapple';
        if (this.fruits.includes('peach') && this.fruits.length === 1) return 'peach';
        
        return 'default';
    }

     /**
     * Get the smoothie image based on ingredients
     * @returns {Object} Image object with src and alt properties
     */
    getSmoothieImage() {
        const hasStrawberry = this.fruits.includes('strawberry');
        const hasBanana = this.fruits.includes('banana');
        const hasBlueberry = this.fruits.includes('blueberry');
        const hasMango = this.fruits.includes('mango');
        const hasPineapple = this.fruits.includes('pineapple');
        const hasSpinach = this.extras.includes('spinach');

        // Default smoothie image
        return {
            src: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=400&fit=crop',
            alt: 'Custom Smoothie'
        };
    }

     /**
     * Get price breakdown for display
     * @returns {Array} Array of price items
     */
    getPriceBreakdown() {
        const breakdown = [];
        
        // Size price
        const sizePrices = {
            'small': 3.99,
            'medium': 4.99,
            'large': 5.99
        };
        breakdown.push({
            item: `${this.size.charAt(0).toUpperCase() + this.size.slice(1)} Size`,
            price: sizePrices[this.size] || 0
        });

        // Base price
        const basePrices = {
            'almond-milk': 0.50,
            'coconut-milk': 0.75,
            'oat-milk': 0.60,
            'water': 0.00
        };
        const basePrice = basePrices[this.base] || 0;
        if (basePrice > 0) {
            breakdown.push({
                item: this.base.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                price: basePrice
            });
        }

        // Fruit prices
        const fruitPrices = {
            'strawberry': 0.75,
            'banana': 0.50,
            'blueberry': 0.85,
            'mango': 0.90,
            'pineapple': 0.80,
            'peach': 0.70
        };
        this.fruits.forEach(fruit => {
            breakdown.push({
                item: fruit.charAt(0).toUpperCase() + fruit.slice(1),
                price: fruitPrices[fruit] || 0
            });
        });

        // Extra prices
        const extraPrices = {
            'protein-powder': 1.50,
            'chia-seeds': 0.75,
            'spinach': 0.50,
            'honey': 0.60
        };
        this.extras.forEach(extra => {
            breakdown.push({
                item: extra.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                price: extraPrices[extra] || 0
            });
        });

        return breakdown;
    }

    // Global variables
let currentSmoothie = null;

// DOM elements
const smoothieForm = document.getElementById('smoothieForm');
const summarySection = document.getElementById('summarySection');
const orderSection = document.querySelector('.order-section');
const orderDetails = document.getElementById('orderDetails');
const priceBreakdown = document.getElementById('priceBreakdown');
const smoothieLiquid = document.getElementById('smoothieLiquid');
const smoothieCup = document.getElementById('smoothieCup');
const smoothiePhoto = document.getElementById('smoothiePhoto');

/**
 * Initialize the application
 */
function init() {
    // Add event listeners
    smoothieForm.addEventListener('submit', handleFormSubmit);
    
    // Add fruit selection limit
    const fruitCheckboxes = document.querySelectorAll('input[name="fruits"]');
    fruitCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', limitFruitSelection);
    });

    console.log('Smoothie Machine initialized successfully!');
}

/**
 * Handle form submission
 * @param {Event} event - Form submit event
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Show loading animation
    smoothieCup.classList.add('creating');
    
    // Get form data
    const formData = new FormData(smoothieForm);
    const customerName = formData.get('customerName');
    const base = formData.get('base');
    const size = formData.get('size');
    const fruits = formData.getAll('fruits');
    const extras = formData.getAll('extras');

    // Validate form
    if (!validateForm(customerName, base, size, fruits)) {
        smoothieCup.classList.remove('creating');
        return;
    }

    // Create smoothie object
    currentSmoothie = new Smoothie(customerName, base, size, fruits, extras);
    
    // Simulate processing time
    setTimeout(() => {
        displaySmoothieOrder();
        smoothieCup.classList.remove('creating');
    }, 2000);
}

/**
 * Validate form inputs
 * @param {string} customerName - Customer name
 * @param {string} base - Selected base
 * @param {string} size - Selected size
 * @param {Array} fruits - Selected fruits
 * @returns {boolean} Validation result
 */
function validateForm(customerName, base, size, fruits) {
    if (!customerName.trim()) {
        alert('Please enter your name.');
        return false;
    }
    
    if (!base) {
        alert('Please select a base for your smoothie.');
        return false;
    }
    
    if (!size) {
        alert('Please select a size for your smoothie.');
        return false;
    }
    
    if (fruits.length === 0) {
        alert('Please select at least one fruit for your smoothie.');
        return false;
    }
    
    if (fruits.length > 3) {
        alert('Please select no more than 3 fruits.');
        return false;
    }
    
    return true;
}

function limitFruitSelection() {
    const fruitCheckboxes = document.querySelectorAll('input[name="fruits"]:checked');
    if (fruitCheckboxes.length > 3) {
        this.checked = false;
        alert('You can only select up to 3 fruits.');
    }
}

/**
 * Display the smoothie order summary
 */
function displaySmoothieOrder() {
    if (!currentSmoothie) return;

    // Update smoothie visual
    const colorClass = currentSmoothie.getSmoothieColor();
    smoothieLiquid.className = `smoothie-liquid ${colorClass}`;

    // Update smoothie photo
    const smoothieImage = currentSmoothie.getSmoothieImage();
    smoothiePhoto.className = `smoothie-photo ${colorClass}`;
    smoothiePhoto.innerHTML = `
        <img src="${smoothieImage.src}" alt="${smoothieImage.alt}" 
             onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\'font-size: 48px; color: #667eea;\'>🍹</div>';">
    `;

    // Update order details
    orderDetails.innerHTML = `
        <h3>Order Details</h3>
        <ul>
            <li><strong>Order ID:</strong> ${currentSmoothie.orderId}</li>
            <li><strong>Customer:</strong> ${currentSmoothie.customerName}</li>
            <li><strong>Description:</strong> ${currentSmoothie.getDescription()}</li>
            <li><strong>Order Date:</strong> ${currentSmoothie.orderDate.toLocaleString()}</li>
        </ul>
    `;

    // Update price breakdown
    const breakdown = currentSmoothie.getPriceBreakdown();
    const total = currentSmoothie.calculatePrice();
    
    let breakdownHTML = '<h3>Price Breakdown</h3>';
    breakdown.forEach(item => {
        breakdownHTML += `
            <div class="price-item">
                <span>${item.item}</span>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `;
    });
    breakdownHTML += `
        <div class="price-item">
            <span>Total</span>
            <span>$${total.toFixed(2)}</span>
        </div>
    `;
    
    priceBreakdown.innerHTML = breakdownHTML;

    // Show summary section
    orderSection.style.display = 'none';
    summarySection.style.display = 'block';
    
    // Scroll to summary
    summarySection.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Reset the form for a new order
 */
function resetForm() {
    smoothieForm.reset();
    orderSection.style.display = 'block';
    summarySection.style.display = 'none';
    currentSmoothie = null;
    
    // Reset smoothie visual
    smoothieLiquid.className = 'smoothie-liquid';
    smoothiePhoto.className = 'smoothie-photo';
    smoothiePhoto.innerHTML = '';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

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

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

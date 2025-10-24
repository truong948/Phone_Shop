// Pattern: Strategy - Interface for pricing strategies
// Defines the contract that all pricing strategies must implement

/**
 * Abstract base class for pricing strategies
 * All concrete pricing strategies must implement the apply method
 */
export class PricingStrategy {
    /**
     * Apply pricing strategy to calculate final price
     * @param {number} basePrice - Original price of the product
     * @param {Object} context - Additional context (user, product, etc.)
     * @returns {Object} - { finalPrice: number, breakdown: Object }
     */
    apply(basePrice, context = {}) {
        throw new Error('PricingStrategy.apply() must be implemented by subclass');
    }

    /**
     * Get strategy name for identification
     * @returns {string} Strategy name
     */
    getName() {
        return this.constructor.name;
    }
}


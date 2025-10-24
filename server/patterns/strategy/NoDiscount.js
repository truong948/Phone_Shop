// Pattern: Strategy - No discount strategy
// Returns the original price without any modifications
import { PricingStrategy } from './PricingStrategy.js';

export class NoDiscount extends PricingStrategy {
    /**
     * Apply no discount - returns original price
     * @param {number} basePrice - Original price
     * @param {Object} context - Additional context (unused in this strategy)
     * @returns {Object} - { finalPrice: number, breakdown: Object }
     */
    apply(basePrice, context = {}) {
        return {
            finalPrice: basePrice,
            breakdown: {
                originalPrice: basePrice,
                discount: 0,
                discountType: 'none',
                strategy: 'NoDiscount'
            }
        };
    }
}


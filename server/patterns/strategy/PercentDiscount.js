// Pattern: Strategy - Percentage discount strategy
// Applies a percentage discount to the base price
import { PricingStrategy } from './PricingStrategy.js';

export class PercentDiscount extends PricingStrategy {
    constructor(percentage) {
        super();
        this.percentage = Math.min(Math.max(percentage, 0), 100); // Clamp between 0-100%
    }

    /**
     * Apply percentage discount
     * @param {number} basePrice - Original price
     * @param {Object} context - Additional context
     * @returns {Object} - { finalPrice: number, breakdown: Object }
     */
    apply(basePrice, context = {}) {
        const discountAmount = Math.round((basePrice * this.percentage) / 100);
        const finalPrice = Math.max(basePrice - discountAmount, 0); // Ensure price doesn't go below 0

        return {
            finalPrice,
            breakdown: {
                originalPrice: basePrice,
                discount: discountAmount,
                discountType: 'percentage',
                discountPercentage: this.percentage,
                strategy: 'PercentDiscount'
            }
        };
    }
}


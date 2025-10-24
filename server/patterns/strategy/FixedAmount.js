// Pattern: Strategy - Fixed amount discount strategy
// Applies a fixed amount discount to the base price
import { PricingStrategy } from './PricingStrategy.js';

export class FixedAmount extends PricingStrategy {
    constructor(amount) {
        super();
        this.amount = Math.max(amount, 0); // Ensure non-negative amount
    }

    /**
     * Apply fixed amount discount
     * @param {number} basePrice - Original price
     * @param {Object} context - Additional context
     * @returns {Object} - { finalPrice: number, breakdown: Object }
     */
    apply(basePrice, context = {}) {
        const discountAmount = Math.min(this.amount, basePrice); // Don't discount more than the price
        const finalPrice = Math.max(basePrice - discountAmount, 0);

        return {
            finalPrice,
            breakdown: {
                originalPrice: basePrice,
                discount: discountAmount,
                discountType: 'fixed',
                discountAmount: this.amount,
                strategy: 'FixedAmount'
            }
        };
    }
}


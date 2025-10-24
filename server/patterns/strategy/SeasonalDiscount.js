// Pattern: Strategy - Seasonal discount strategy
// Applies seasonal discounts based on current date and context
import { PricingStrategy } from './PricingStrategy.js';

export class SeasonalDiscount extends PricingStrategy {
    constructor(seasonalRules = {}) {
        super();
        // Default seasonal rules (can be customized)
        this.rules = {
            newYear: { months: [0, 1], discount: 15 }, // January, February
            summer: { months: [5, 6, 7], discount: 10 }, // June, July, August
            blackFriday: { months: [10], discount: 20 }, // November
            christmas: { months: [11], discount: 25 }, // December
            ...seasonalRules
        };
    }

    /**
     * Apply seasonal discount based on current date
     * @param {number} basePrice - Original price
     * @param {Object} context - Additional context (current date, etc.)
     * @returns {Object} - { finalPrice: number, breakdown: Object }
     */
    apply(basePrice, context = {}) {
        const currentDate = context.currentDate || new Date();
        const currentMonth = currentDate.getMonth();

        // Find applicable seasonal rule
        let applicableRule = null;
        let seasonName = 'none';

        for (const [season, rule] of Object.entries(this.rules)) {
            if (rule.months.includes(currentMonth)) {
                applicableRule = rule;
                seasonName = season;
                break;
            }
        }

        if (!applicableRule) {
            // No seasonal discount applicable
            return {
                finalPrice: basePrice,
                breakdown: {
                    originalPrice: basePrice,
                    discount: 0,
                    discountType: 'seasonal',
                    season: 'none',
                    strategy: 'SeasonalDiscount'
                }
            };
        }

        const discountAmount = Math.round((basePrice * applicableRule.discount) / 100);
        const finalPrice = Math.max(basePrice - discountAmount, 0);

        return {
            finalPrice,
            breakdown: {
                originalPrice: basePrice,
                discount: discountAmount,
                discountType: 'seasonal',
                season: seasonName,
                discountPercentage: applicableRule.discount,
                strategy: 'SeasonalDiscount'
            }
        };
    }
}


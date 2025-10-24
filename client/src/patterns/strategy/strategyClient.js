// Pattern: Strategy - Frontend client for pricing strategies
// Demonstrates strategy pattern in the frontend for pricing calculations

export class PricingStrategyClient {
    constructor() {
        this.strategies = {
            none: new NoDiscountStrategy(),
            percent: new PercentDiscountStrategy(),
            fixed: new FixedAmountStrategy(),
            seasonal: new SeasonalDiscountStrategy()
        }
    }

    applyStrategy(strategyName, basePrice, value = 0, context = {}) {
        const strategy = this.strategies[strategyName]
        if (!strategy) {
            throw new Error(`Unknown strategy: ${strategyName}`)
        }

        return strategy.apply(basePrice, value, context)
    }

    getAvailableStrategies() {
        return Object.keys(this.strategies).map(key => ({
            key,
            name: this.strategies[key].getName(),
            description: this.strategies[key].getDescription()
        }))
    }
}

// Base strategy class
class PricingStrategy {
    apply(basePrice, value, context) {
        throw new Error('Strategy.apply() must be implemented')
    }

    getName() {
        return this.constructor.name
    }

    getDescription() {
        return 'Base pricing strategy'
    }
}

// No discount strategy
class NoDiscountStrategy extends PricingStrategy {
    apply(basePrice, value, context) {
        return {
            finalPrice: basePrice,
            breakdown: {
                originalPrice: basePrice,
                discount: 0,
                discountType: 'none',
                strategy: 'NoDiscount'
            }
        }
    }

    getDescription() {
        return 'Không áp dụng giảm giá'
    }
}

// Percentage discount strategy
class PercentDiscountStrategy extends PricingStrategy {
    apply(basePrice, value, context) {
        const percentage = Math.min(Math.max(value, 0), 100)
        const discountAmount = Math.round((basePrice * percentage) / 100)
        const finalPrice = Math.max(basePrice - discountAmount, 0)

        return {
            finalPrice,
            breakdown: {
                originalPrice: basePrice,
                discount: discountAmount,
                discountType: 'percentage',
                discountPercentage: percentage,
                strategy: 'PercentDiscount'
            }
        }
    }

    getDescription() {
        return 'Giảm giá theo phần trăm'
    }
}

// Fixed amount discount strategy
class FixedAmountStrategy extends PricingStrategy {
    apply(basePrice, value, context) {
        const discountAmount = Math.min(Math.max(value, 0), basePrice)
        const finalPrice = Math.max(basePrice - discountAmount, 0)

        return {
            finalPrice,
            breakdown: {
                originalPrice: basePrice,
                discount: discountAmount,
                discountType: 'fixed',
                discountAmount: value,
                strategy: 'FixedAmount'
            }
        }
    }

    getDescription() {
        return 'Giảm giá số tiền cố định'
    }
}

// Seasonal discount strategy
class SeasonalDiscountStrategy extends PricingStrategy {
    apply(basePrice, value, context) {
        const currentDate = context.currentDate || new Date()
        const currentMonth = currentDate.getMonth()

        // Seasonal rules
        const seasonalRules = {
            newYear: { months: [0, 1], discount: 15 }, // January, February
            summer: { months: [5, 6, 7], discount: 10 }, // June, July, August
            blackFriday: { months: [10], discount: 20 }, // November
            christmas: { months: [11], discount: 25 } // December
        }

        // Find applicable seasonal rule
        let applicableRule = null
        let seasonName = 'none'

        for (const [season, rule] of Object.entries(seasonalRules)) {
            if (rule.months.includes(currentMonth)) {
                applicableRule = rule
                seasonName = season
                break
            }
        }

        if (!applicableRule) {
            return {
                finalPrice: basePrice,
                breakdown: {
                    originalPrice: basePrice,
                    discount: 0,
                    discountType: 'seasonal',
                    season: 'none',
                    strategy: 'SeasonalDiscount'
                }
            }
        }

        const discountAmount = Math.round((basePrice * applicableRule.discount) / 100)
        const finalPrice = Math.max(basePrice - discountAmount, 0)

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
        }
    }

    getDescription() {
        return 'Giảm giá theo mùa (Tết, Hè, Black Friday, Giáng sinh)'
    }
}

// Create singleton instance
export const pricingClient = new PricingStrategyClient()

// Utility function to format price
export function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price)
}

// Utility function to get strategy options for UI
export function getStrategyOptions() {
    return pricingClient.getAvailableStrategies()
}


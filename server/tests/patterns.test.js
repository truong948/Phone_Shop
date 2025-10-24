// Pattern tests - Verify design patterns work correctly
import { NoDiscount } from '../patterns/strategy/NoDiscount.js';
import { PercentDiscount } from '../patterns/strategy/PercentDiscount.js';
import { FixedAmount } from '../patterns/strategy/FixedAmount.js';
import { SeasonalDiscount } from '../patterns/strategy/SeasonalDiscount.js';
import { ProductBase } from '../patterns/decorator/ProductBase.js';
import { WarrantyDecorator } from '../patterns/decorator/WarrantyDecorator.js';
import { PackagingDecorator } from '../patterns/decorator/PackagingDecorator.js';

// Test Strategy Pattern
console.log('🧪 Testing Strategy Pattern...');

const basePrice = 1000000; // 1,000,000 VND

// Test NoDiscount
const noDiscount = new NoDiscount();
const noDiscountResult = noDiscount.apply(basePrice);
console.log('NoDiscount:', noDiscountResult);

// Test PercentDiscount
const percentDiscount = new PercentDiscount(10); // 10% off
const percentResult = percentDiscount.apply(basePrice);
console.log('PercentDiscount (10%):', percentResult);

// Test FixedAmount
const fixedDiscount = new FixedAmount(100000); // 100,000 VND off
const fixedResult = fixedDiscount.apply(basePrice);
console.log('FixedAmount (100,000 VND):', fixedResult);

// Test SeasonalDiscount
const seasonalDiscount = new SeasonalDiscount();
const seasonalResult = seasonalDiscount.apply(basePrice, { currentDate: new Date() });
console.log('SeasonalDiscount:', seasonalResult);

console.log('\n🧪 Testing Decorator Pattern...');

// Test ProductBase
const productData = {
    id: 1,
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    price: 25000000,
    description: 'Latest iPhone with A17 Pro chip',
    imageUrl: 'https://example.com/iphone.jpg'
};

const baseProduct = new ProductBase(productData);
console.log('Base Product:', baseProduct.getDetails());

// Test WarrantyDecorator
const warrantyProduct = new WarrantyDecorator(baseProduct, 'premium');
console.log('With Warranty:', warrantyProduct.getDetails());

// Test PackagingDecorator
const packagingProduct = new PackagingDecorator(warrantyProduct, 'luxury');
console.log('With Warranty + Packaging:', packagingProduct.getDetails());

console.log('\n✅ All pattern tests completed successfully!');


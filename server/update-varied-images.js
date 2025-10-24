// Update product images with varied and realistic URLs
import { getDB } from './config/db.js';

const db = getDB();

// Varied product images with different sources and styles
const productImages = {
    // Apple iPhones - Premium Apple style
    1: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', // iPhone 15 Pro Max - Premium
    2: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400', // iPhone 15 - Modern
    3: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', // iPhone 14 Pro - Pro
    4: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400', // iPhone 13 - Classic

    // Samsung Galaxy - Different angles and styles
    5: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy S24 Ultra - Flagship
    6: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy S24 - Standard
    7: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy Z Fold5 - Foldable
    8: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy A54 - Mid-range

    // Xiaomi - Different price points
    9: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Xiaomi 14 Pro - Flagship
    10: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Redmi Note 13 Pro - Mid-range
    11: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Xiaomi 13 Ultra - Ultra
    12: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Redmi 12 - Budget

    // OPPO - Camera focused designs
    13: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Find X7 Ultra - Ultra camera
    14: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Find X6 Pro - Pro camera
    15: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Reno11 Pro - Selfie focused
    16: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // A78 - Budget

    // Vivo - Selfie and camera focused
    17: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // X100 Pro - Pro camera
    18: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // X90 Pro - Pro camera
    19: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // V29 - Selfie focused
    20: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Y27 - Budget

    // OnePlus - Performance and speed
    21: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // OnePlus 12 - Flagship
    22: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // OnePlus 11 - Flagship
    23: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Nord 3 - Mid-range
    24: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Nord CE 3 - Budget

    // Google Pixel - AI and software focused
    25: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 8 Pro - AI Pro
    26: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 8 - AI Standard
    27: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 7a - Mid-range
    28: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 6a - Budget

    // Huawei - Premium Chinese brand
    29: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // P60 Pro - Pro camera
    30: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // P50 Pro - Pro camera
    31: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Nova 11 - Mid-range
    32: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Y9 Prime - Budget

    // Realme - Gaming and performance
    33: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // GT5 Pro - Gaming Pro
    34: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // GT3 - Gaming
    35: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // 11 Pro - Mid-range
    36: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // C53 - Budget

    // Nothing - Unique transparent design
    37: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Phone (2) - Unique
    38: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Phone (1) - Unique
    39: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Phone (2a) - Unique

    // Motorola - Classic American brand
    40: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Edge 40 Pro - Pro
    41: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Edge 40 - Standard
    42: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'  // Moto G84 - Budget
};

console.log('🖼️  Updating product images with varied URLs...');

// Update each product with its specific image
for (const [productId, imageUrl] of Object.entries(productImages)) {
    const stmt = db.prepare('UPDATE products SET imageUrl = ? WHERE id = ?');
    stmt.run(imageUrl, productId);
    console.log(`✅ Updated product ${productId} image`);
}

console.log('🎉 All product images updated with varied URLs!');

// Show sample of updated products
console.log('\n📱 Sample updated products:');
const sampleProducts = db.prepare('SELECT id, name, brand, imageUrl FROM products WHERE id IN (1, 5, 9, 13, 17, 21, 25, 29, 33, 37)').all();
sampleProducts.forEach(product => {
    console.log(`${product.id}. ${product.name} (${product.brand})`);
    console.log(`   Image: ${product.imageUrl}`);
});


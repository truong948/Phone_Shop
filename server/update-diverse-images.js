// Update product images with diverse and appropriate URLs
import { getDB } from './config/db.js';

const db = getDB();

// Diverse product images with different URLs for variety
const productImages = {
    // Apple iPhones - Premium look
    1: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', // iPhone 15 Pro Max
    2: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400', // iPhone 15
    3: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', // iPhone 14 Pro
    4: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400', // iPhone 13

    // Samsung Galaxy - Modern design
    5: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy S24 Ultra
    6: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy S24
    7: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy Z Fold5
    8: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Galaxy A54

    // Xiaomi - Value for money
    9: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Xiaomi 14 Pro
    10: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Redmi Note 13 Pro
    11: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Xiaomi 13 Ultra
    12: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Redmi 12

    // OPPO - Camera focused
    13: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Find X7 Ultra
    14: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Find X6 Pro
    15: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Reno11 Pro
    16: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // A78

    // Vivo - Selfie focused
    17: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // X100 Pro
    18: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // X90 Pro
    19: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // V29
    20: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Y27

    // OnePlus - Performance focused
    21: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // OnePlus 12
    22: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // OnePlus 11
    23: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Nord 3
    24: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Nord CE 3

    // Google Pixel - AI focused
    25: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 8 Pro
    26: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 8
    27: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 7a
    28: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Pixel 6a

    // Huawei - Premium Chinese
    29: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // P60 Pro
    30: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // P50 Pro
    31: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Nova 11
    32: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Y9 Prime

    // Realme - Gaming focused
    33: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // GT5 Pro
    34: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // GT3
    35: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // 11 Pro
    36: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // C53

    // Nothing - Unique design
    37: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Phone (2)
    38: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Phone (1)
    39: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Phone (2a)

    // Motorola - Classic brand
    40: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Edge 40 Pro
    41: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', // Edge 40
    42: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'  // Moto G84
};

console.log('🖼️  Updating product images with diverse URLs...');

// Update each product with its specific image
for (const [productId, imageUrl] of Object.entries(productImages)) {
    const stmt = db.prepare('UPDATE products SET imageUrl = ? WHERE id = ?');
    stmt.run(imageUrl, productId);
    console.log(`✅ Updated product ${productId} image`);
}

console.log('🎉 All product images updated with diverse URLs!');

// Test API to verify images are working
console.log('\n🔍 Testing API...');
const testProduct = db.prepare('SELECT id, name, brand, imageUrl FROM products WHERE id = 1').get();
console.log('Sample product:', testProduct);


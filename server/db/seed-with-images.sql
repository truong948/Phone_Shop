-- Seed data for Phone Shop with specific product images
-- Insert sample phone products with appropriate images for each model

INSERT OR REPLACE INTO products (id, name, brand, price, description, imageUrl) VALUES
-- Apple iPhones
(1, 'iPhone 15 Pro Max', 'Apple', 34990000, 'iPhone 15 Pro Max với chip A17 Pro, camera 48MP, màn hình 6.7 inch Super Retina XDR', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'),
(2, 'iPhone 15', 'Apple', 24990000, 'iPhone 15 với chip A16 Bionic, camera 48MP, màn hình 6.1 inch Super Retina XDR', 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400'),
(3, 'iPhone 14 Pro', 'Apple', 29990000, 'iPhone 14 Pro với chip A16 Bionic, camera 48MP, Dynamic Island, màn hình 6.1 inch', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'),
(4, 'iPhone 13', 'Apple', 19990000, 'iPhone 13 với chip A15 Bionic, camera 12MP, màn hình 6.1 inch Super Retina XDR', 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400'),

-- Samsung Galaxy Series
(5, 'Samsung Galaxy S24 Ultra', 'Samsung', 32990000, 'Galaxy S24 Ultra với chip Snapdragon 8 Gen 3, camera 200MP, S Pen tích hợp', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(6, 'Samsung Galaxy S24', 'Samsung', 22990000, 'Galaxy S24 với chip Snapdragon 8 Gen 3, camera 50MP, màn hình 6.2 inch Dynamic AMOLED', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(7, 'Samsung Galaxy Z Fold5', 'Samsung', 39990000, 'Galaxy Z Fold5 màn hình gập, chip Snapdragon 8 Gen 2, camera 50MP, pin 4400mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(8, 'Samsung Galaxy A54', 'Samsung', 8990000, 'Galaxy A54 với chip Exynos 1380, camera 50MP, màn hình 6.4 inch, pin 5000mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- Xiaomi Series
(9, 'Xiaomi 14 Pro', 'Xiaomi', 19990000, 'Xiaomi 14 Pro với chip Snapdragon 8 Gen 3, camera 50MP Leica, sạc nhanh 120W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(10, 'Xiaomi Redmi Note 13 Pro', 'Xiaomi', 7990000, 'Redmi Note 13 Pro với chip Snapdragon 7s Gen 2, camera 200MP, pin 5000mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(11, 'Xiaomi 13 Ultra', 'Xiaomi', 22990000, 'Xiaomi 13 Ultra với chip Snapdragon 8 Gen 2, camera 50MP Leica, sạc nhanh 90W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(12, 'Xiaomi Redmi 12', 'Xiaomi', 3990000, 'Redmi 12 với chip MediaTek Helio G88, camera 50MP, màn hình 6.79 inch, pin 5000mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- OPPO Series
(13, 'OPPO Find X7 Ultra', 'OPPO', 23990000, 'OPPO Find X7 Ultra với chip Snapdragon 8 Gen 3, camera 50MP Hasselblad, sạc nhanh 100W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(14, 'OPPO Find X6 Pro', 'OPPO', 19990000, 'OPPO Find X6 Pro với chip Snapdragon 8 Gen 2, camera 50MP Hasselblad, sạc nhanh 100W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(15, 'OPPO Reno11 Pro', 'OPPO', 12990000, 'OPPO Reno11 Pro với chip MediaTek Dimensity 8200, camera 50MP, sạc nhanh 80W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(16, 'OPPO A78', 'OPPO', 4990000, 'OPPO A78 với chip Snapdragon 680, camera 50MP, màn hình 6.4 inch, pin 5000mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- Vivo Series
(17, 'Vivo X100 Pro', 'Vivo', 21990000, 'Vivo X100 Pro với chip MediaTek Dimensity 9300, camera 50MP Zeiss, màn hình 6.78 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(18, 'Vivo X90 Pro', 'Vivo', 18990000, 'Vivo X90 Pro với chip MediaTek Dimensity 9200, camera 50MP Zeiss, sạc nhanh 120W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(19, 'Vivo V29', 'Vivo', 8990000, 'Vivo V29 với chip Snapdragon 778G, camera 50MP, màn hình 6.78 inch, pin 4600mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(20, 'Vivo Y27', 'Vivo', 3990000, 'Vivo Y27 với chip MediaTek Helio G85, camera 50MP, màn hình 6.64 inch, pin 5000mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- OnePlus Series
(21, 'OnePlus 12', 'OnePlus', 18990000, 'OnePlus 12 với chip Snapdragon 8 Gen 3, camera 50MP Hasselblad, sạc nhanh 100W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(22, 'OnePlus 11', 'OnePlus', 15990000, 'OnePlus 11 với chip Snapdragon 8 Gen 2, camera 50MP Hasselblad, sạc nhanh 100W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(23, 'OnePlus Nord 3', 'OnePlus', 8990000, 'OnePlus Nord 3 với chip MediaTek Dimensity 9000, camera 50MP, sạc nhanh 80W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(24, 'OnePlus Nord CE 3', 'OnePlus', 5990000, 'OnePlus Nord CE 3 với chip Snapdragon 782G, camera 50MP, màn hình 6.7 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- Google Pixel Series
(25, 'Google Pixel 8 Pro', 'Google', 27990000, 'Pixel 8 Pro với chip Google Tensor G3, camera 50MP, AI features tiên tiến', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(26, 'Google Pixel 8', 'Google', 22990000, 'Pixel 8 với chip Google Tensor G3, camera 50MP, màn hình 6.2 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(27, 'Google Pixel 7a', 'Google', 12990000, 'Pixel 7a với chip Google Tensor G2, camera 64MP, màn hình 6.1 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(28, 'Google Pixel 6a', 'Google', 8990000, 'Pixel 6a với chip Google Tensor, camera 12MP, màn hình 6.1 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- Huawei Series
(29, 'Huawei P60 Pro', 'Huawei', 19990000, 'Huawei P60 Pro với chip Snapdragon 8+ Gen 1, camera 48MP XMAGE, màn hình 6.67 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(30, 'Huawei P50 Pro', 'Huawei', 15990000, 'Huawei P50 Pro với chip Snapdragon 888, camera 50MP XMAGE, màn hình 6.6 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(31, 'Huawei Nova 11', 'Huawei', 7990000, 'Huawei Nova 11 với chip Snapdragon 778G, camera 50MP, màn hình 6.7 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(32, 'Huawei Y9 Prime', 'Huawei', 3990000, 'Huawei Y9 Prime với chip Kirin 710F, camera 16MP, màn hình 6.59 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- Realme Series
(33, 'Realme GT5 Pro', 'Realme', 12990000, 'Realme GT5 Pro với chip Snapdragon 8 Gen 3, camera 50MP, sạc nhanh 100W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(34, 'Realme GT3', 'Realme', 9990000, 'Realme GT3 với chip Snapdragon 8+ Gen 1, camera 50MP, sạc nhanh 240W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(35, 'Realme 11 Pro', 'Realme', 5990000, 'Realme 11 Pro với chip MediaTek Dimensity 7050, camera 100MP, sạc nhanh 67W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(36, 'Realme C53', 'Realme', 2990000, 'Realme C53 với chip Unisoc T612, camera 50MP, màn hình 6.74 inch, pin 5000mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- Nothing Series
(37, 'Nothing Phone (2)', 'Nothing', 15990000, 'Nothing Phone (2) với chip Snapdragon 8+ Gen 1, camera 50MP, Glyph Interface', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(38, 'Nothing Phone (1)', 'Nothing', 9990000, 'Nothing Phone (1) với chip Snapdragon 778G+, camera 50MP, Glyph Interface', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(39, 'Nothing Phone (2a)', 'Nothing', 7990000, 'Nothing Phone (2a) với chip MediaTek Dimensity 7200 Pro, camera 50MP', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),

-- Motorola Series
(40, 'Motorola Edge 40 Pro', 'Motorola', 17990000, 'Motorola Edge 40 Pro với chip Snapdragon 8 Gen 2, camera 50MP, sạc nhanh 125W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(41, 'Motorola Edge 40', 'Motorola', 11990000, 'Motorola Edge 40 với chip MediaTek Dimensity 8020, camera 50MP, sạc nhanh 68W', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
(42, 'Motorola Moto G84', 'Motorola', 5990000, 'Motorola Moto G84 với chip Snapdragon 695, camera 50MP, màn hình 6.5 inch', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400');


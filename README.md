# 📱 Phone Shop - Cửa hàng điện thoại

Một ứng dụng web bán điện thoại được xây dựng với React, Express, SQLite và áp dụng các Design Patterns cơ bản.

## 🎯 Mục tiêu dự án

Dự án này được thiết kế để minh họa việc áp dụng các Design Patterns trong thực tế:
- **Singleton Pattern**: Quản lý kết nối database
- **Strategy Pattern**: Các chiến lược định giá linh hoạt
- **Decorator Pattern**: Thêm tính năng bảo hành và đóng gói

## 🏗️ Kiến trúc hệ thống

```
phone-shop/
├── server/                 # Backend (Express + SQLite)
│   ├── config/            # Singleton database connection
│   ├── models/            # Repository pattern for data access
│   ├── patterns/          # Design patterns implementation
│   │   ├── strategy/      # Pricing strategies
│   │   └── decorator/     # Product decorators
│   ├── controllers/       # Business logic
│   ├── routes/           # API endpoints
│   └── db/               # Database schema & seed data
├── client/               # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React Context for state management
│   │   ├── services/     # API client
│   │   └── patterns/     # Frontend pattern implementations
└── docs/                 # Documentation & screenshots
```

## 🎨 Design Patterns được áp dụng

### 1. Singleton Pattern
**Mục đích**: Đảm bảo chỉ có một kết nối database duy nhất trong toàn bộ ứng dụng.

**Triển khai**: `server/config/db.js`
```javascript
// Pattern: Singleton
let instance = null;
export function getDB() {
  if (!instance) {
    instance = new Database('./server/db/phone_shop.sqlite');
  }
  return instance;
}
```

**Sơ đồ ASCII**:
```
┌─────────────────┐
│   Application   │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│   getDB()       │ ◄─── Singleton
│   (Single       │      (One instance only)
│    Instance)    │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│   SQLite DB     │
└─────────────────┘
```

### 2. Strategy Pattern
**Mục đích**: Cho phép thay đổi thuật toán định giá mà không ảnh hưởng đến code hiện tại.

**Triển khai**: `server/patterns/strategy/`
- `PricingStrategy.js` - Interface cơ sở
- `NoDiscount.js` - Không giảm giá
- `PercentDiscount.js` - Giảm theo phần trăm
- `FixedAmount.js` - Giảm số tiền cố định
- `SeasonalDiscount.js` - Giảm theo mùa

**Sơ đồ ASCII**:
```
┌─────────────────┐
│   Controller    │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ PricingStrategy │ ◄─── Interface
└─────────┬───────┘
          │
    ┌─────┼─────┐
    ▼     ▼     ▼
┌──────┐ ┌──────┐ ┌──────┐
│NoDisc│ │Percent│ │Fixed │
└──────┘ └──────┘ └──────┘
```

### 3. Decorator Pattern
**Mục đích**: Thêm tính năng bảo hành và đóng gói vào sản phẩm mà không thay đổi cấu trúc gốc.

**Triển khai**: `server/patterns/decorator/`
- `ProductBase.js` - Sản phẩm cơ bản
- `WarrantyDecorator.js` - Thêm bảo hành
- `PackagingDecorator.js` - Thêm đóng gói

**Sơ đồ ASCII**:
```
┌─────────────────┐
│   ProductBase   │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│WarrantyDecorator│ ◄─── Wraps ProductBase
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│PackagingDecorator│ ◄─── Wraps WarrantyDecorator
└─────────────────┘
```

## 🚀 Cách chạy dự án

### Yêu cầu hệ thống
- Node.js >= 16.0.0
- npm >= 8.0.0

### Cài đặt và chạy

1. **Clone repository**
```bash
git clone <repository-url>
cd phone-shop
```

2. **Cài đặt dependencies**
```bash
npm run install-all
```

3. **Khởi tạo database với dữ liệu mẫu**
```bash
npm run seed
```

4. **Chạy ứng dụng (development)**
```bash
npm run dev
```

5. **Truy cập ứng dụng**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Health Check: http://localhost:3000/api/health

### Build cho production

```bash
# Build frontend
npm run build

# Chạy production server
npm start
```

## 📚 API Documentation

### Products API

#### GET /api/products
Lấy danh sách sản phẩm với phân trang và tìm kiếm

**Query Parameters:**
- `page` (number): Trang hiện tại (default: 1)
- `pageSize` (number): Số sản phẩm mỗi trang (default: 10)
- `search` (string): Từ khóa tìm kiếm
- `brand` (string): Lọc theo thương hiệu

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

#### GET /api/products/:id
Lấy thông tin chi tiết sản phẩm

#### POST /api/products
Tạo sản phẩm mới (Admin)

**Request Body:**
```json
{
  "name": "iPhone 15 Pro Max",
  "brand": "Apple",
  "price": 34990000,
  "description": "iPhone 15 Pro Max với chip A17 Pro",
  "imageUrl": "https://example.com/image.jpg"
}
```

#### PUT /api/products/:id
Cập nhật sản phẩm (Admin)

#### DELETE /api/products/:id
Xóa sản phẩm (Admin)

#### GET /api/products/:id/pricing
Tính giá sản phẩm với chiến lược định giá

**Query Parameters:**
- `strategy` (string): Loại chiến lược (none, percent, fixed, seasonal)
- `value` (number): Giá trị áp dụng

#### GET /api/products/:id/decorate
Lấy sản phẩm với decorators

**Query Parameters:**
- `warranty` (boolean): Có bảo hành mở rộng
- `packaging` (boolean): Có đóng gói cao cấp
- `warrantyType` (string): Loại bảo hành (standard, premium, ultimate)
- `packagingType` (string): Loại đóng gói (standard, luxury, gift)

### Cart API

#### GET /api/cart
Lấy nội dung giỏ hàng

#### POST /api/cart
Thêm sản phẩm vào giỏ hàng

**Request Body:**
```json
{
  "productId": 1,
  "qty": 2,
  "addons": {
    "warranty": true,
    "packaging": true,
    "warrantyType": "standard",
    "packagingType": "luxury"
  }
}
```

#### PUT /api/cart/:itemId
Cập nhật sản phẩm trong giỏ hàng

#### DELETE /api/cart/:itemId
Xóa sản phẩm khỏi giỏ hàng

#### DELETE /api/cart
Xóa toàn bộ giỏ hàng

## 🔧 Hướng dẫn mở rộng

### Thêm chiến lược định giá mới

1. Tạo file mới trong `server/patterns/strategy/`
```javascript
// Pattern: Strategy - New pricing strategy
import { PricingStrategy } from './PricingStrategy.js';

export class NewDiscountStrategy extends PricingStrategy {
  apply(basePrice, context = {}) {
    // Implement your pricing logic
    return {
      finalPrice: calculatedPrice,
      breakdown: { /* pricing details */ }
    };
  }
}
```

2. Cập nhật controller để sử dụng chiến lược mới
```javascript
// In productController.js
import { NewDiscountStrategy } from '../patterns/strategy/NewDiscountStrategy.js';

// Add case in switch statement
case 'newstrategy':
  pricingStrategy = new NewDiscountStrategy();
  break;
```

### Thêm decorator mới

1. Tạo file mới trong `server/patterns/decorator/`
```javascript
// Pattern: Decorator - New product decorator
export class NewFeatureDecorator {
  constructor(product, options = {}) {
    this.product = product;
    this.options = options;
  }

  getPrice() {
    return this.product.getPrice() + this.calculateAdditionalPrice();
  }

  getDescription() {
    return `${this.product.getDescription()}\n\n✨ New Feature: Description`;
  }

  // Implement other required methods...
}
```

2. Cập nhật controller để hỗ trợ decorator mới
```javascript
// In productController.js
import { NewFeatureDecorator } from '../patterns/decorator/NewFeatureDecorator.js';

// Add decorator logic
if (newFeature === 'true') {
  decoratedProduct = new NewFeatureDecorator(decoratedProduct, options);
}
```

### Thêm tính năng mới

1. **Backend**: Tạo model, controller, route mới
2. **Frontend**: Tạo component và page mới
3. **Database**: Thêm bảng hoặc cột mới trong schema
4. **API**: Cập nhật documentation

## 📸 Screenshots

### Trang chủ
![Home Page](docs/screenshots/home.png)
*Trang chủ với banner, tìm kiếm và danh mục thương hiệu*

### Danh sách sản phẩm
![Products Page](docs/screenshots/products.png)
*Danh sách sản phẩm với bộ lọc và phân trang*

### Giỏ hàng
![Cart Page](docs/screenshots/cart.png)
*Giỏ hàng với chiến lược định giá và decorators*

### Quản lý sản phẩm
![Admin Page](docs/screenshots/admin.png)
*Trang quản lý sản phẩm với CRUD operations*

## 🛠️ Công nghệ sử dụng

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Database với better-sqlite3
- **Zod** - Schema validation
- **Morgan** - HTTP request logger
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool và dev server
- **React Router** - Client-side routing
- **Bootstrap 5** - CSS framework
- **Axios** - HTTP client
- **Context API** - State management

### Design Patterns
- **Singleton** - Database connection
- **Strategy** - Pricing algorithms
- **Decorator** - Product enhancements
- **Repository** - Data access layer

## 📝 Scripts

```bash
# Cài đặt tất cả dependencies
npm run install-all

# Chạy development server (cả frontend và backend)
npm run dev

# Khởi tạo database với dữ liệu mẫu
npm run seed

# Build frontend cho production
npm run build

# Chạy production server
npm start
```

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên hệ

- **Email**: info@phoneshop.vn
- **Website**: https://phoneshop.vn
- **GitHub**: https://github.com/username/phone-shop

---

**Lưu ý**: Dự án này được tạo ra để minh họa việc áp dụng Design Patterns trong thực tế. Các tính năng như thanh toán, xác thực người dùng, và bảo mật chưa được triển khai đầy đủ.


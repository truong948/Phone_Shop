// Pattern: Decorator - Frontend UI Preview
// Demonstrates decorator pattern in the frontend for product preview

export class ProductPreview {
    constructor(product) {
        this.product = product
        this.addons = []
    }

    getPrice() {
        return this.product.price
    }

    getDescription() {
        return this.product.description
    }

    getName() {
        return this.product.name
    }

    getBrand() {
        return this.product.brand
    }

    getImageUrl() {
        return this.product.imageUrl
    }

    getAddons() {
        return [...this.addons]
    }
}

export class WarrantyPreviewDecorator {
    constructor(productPreview, warrantyType = 'standard') {
        this.productPreview = productPreview
        this.warrantyType = warrantyType
        this.warrantyOptions = {
            standard: {
                name: 'Bảo hành mở rộng 1 năm',
                price: Math.round(productPreview.getPrice() * 0.05),
                description: 'Bảo hành mở rộng 1 năm từ nhà sản xuất'
            },
            premium: {
                name: 'Bảo hành mở rộng 2 năm',
                price: Math.round(productPreview.getPrice() * 0.08),
                description: 'Bảo hành mở rộng 2 năm với hỗ trợ ưu tiên'
            },
            ultimate: {
                name: 'Bảo hành mở rộng 3 năm',
                price: Math.round(productPreview.getPrice() * 0.12),
                description: 'Bảo hành mở rộng 3 năm với bảo hiểm toàn diện'
            }
        }

        this.warranty = this.warrantyOptions[warrantyType] || this.warrantyOptions.standard
    }

    getPrice() {
        return this.productPreview.getPrice() + this.warranty.price
    }

    getDescription() {
        return `${this.productPreview.getDescription()}\n\n✨ ${this.warranty.name}: ${this.warranty.description}`
    }

    getName() {
        return this.productPreview.getName()
    }

    getBrand() {
        return this.productPreview.getBrand()
    }

    getImageUrl() {
        return this.productPreview.getImageUrl()
    }

    getAddons() {
        return [...this.productPreview.getAddons(), this.warranty.name]
    }

    getWarrantyDetails() {
        return {
            type: this.warrantyType,
            name: this.warranty.name,
            price: this.warranty.price,
            description: this.warranty.description
        }
    }
}

export class PackagingPreviewDecorator {
    constructor(productPreview, packagingType = 'standard') {
        this.productPreview = productPreview
        this.packagingType = packagingType
        this.packagingOptions = {
            standard: {
                name: 'Đóng gói cao cấp',
                price: 500000,
                description: 'Hộp đựng cao cấp với thiết kế sang trọng'
            },
            luxury: {
                name: 'Đóng gói sang trọng',
                price: 1000000,
                description: 'Hộp đựng sang trọng với vật liệu cao cấp và thiết kế độc quyền'
            },
            gift: {
                name: 'Đóng gói quà tặng',
                price: 800000,
                description: 'Đóng gói quà tặng với hộp đẹp và dây ruy băng'
            }
        }

        this.packaging = this.packagingOptions[packagingType] || this.packagingOptions.standard
    }

    getPrice() {
        return this.productPreview.getPrice() + this.packaging.price
    }

    getDescription() {
        return `${this.productPreview.getDescription()}\n\n🎁 ${this.packaging.name}: ${this.packaging.description}`
    }

    getName() {
        return this.productPreview.getName()
    }

    getBrand() {
        return this.productPreview.getBrand()
    }

    getImageUrl() {
        return this.productPreview.getImageUrl()
    }

    getAddons() {
        return [...this.productPreview.getAddons(), this.packaging.name]
    }

    getPackagingDetails() {
        return {
            type: this.packagingType,
            name: this.packaging.name,
            price: this.packaging.price,
            description: this.packaging.description
        }
    }
}

// Utility function to create decorated product preview
export function createDecoratedPreview(product, addons = {}) {
    let preview = new ProductPreview(product)

    if (addons.warranty) {
        preview = new WarrantyPreviewDecorator(preview, addons.warrantyType || 'standard')
    }

    if (addons.packaging) {
        preview = new PackagingPreviewDecorator(preview, addons.packagingType || 'standard')
    }

    return preview
}

// Format price in VND
export function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price)
}


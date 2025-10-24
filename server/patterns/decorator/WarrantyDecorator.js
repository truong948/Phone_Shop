// Pattern: Decorator - Extended warranty add-on
// Adds extended warranty to the product with additional cost and description
export class WarrantyDecorator {
    constructor(product, warrantyType = 'standard') {
        this.product = product;
        this.warrantyType = warrantyType;
        this.warrantyOptions = {
            standard: {
                name: 'Bảo hành mở rộng 1 năm',
                price: Math.round(product.getPrice() * 0.05), // 5% of base price
                description: 'Bảo hành mở rộng 1 năm từ nhà sản xuất'
            },
            premium: {
                name: 'Bảo hành mở rộng 2 năm',
                price: Math.round(product.getPrice() * 0.08), // 8% of base price
                description: 'Bảo hành mở rộng 2 năm với hỗ trợ ưu tiên'
            },
            ultimate: {
                name: 'Bảo hành mở rộng 3 năm',
                price: Math.round(product.getPrice() * 0.12), // 12% of base price
                description: 'Bảo hành mở rộng 3 năm với bảo hiểm toàn diện'
            }
        };

        this.warranty = this.warrantyOptions[warrantyType] || this.warrantyOptions.standard;
    }

    /**
     * Get the total price including warranty
     * @returns {number} Total price with warranty
     */
    getPrice() {
        return this.product.getPrice() + this.warranty.price;
    }

    /**
     * Get the enhanced description including warranty
     * @returns {string} Enhanced description
     */
    getDescription() {
        return `${this.product.getDescription()}\n\n✨ ${this.warranty.name}: ${this.warranty.description}`;
    }

    /**
     * Get product name
     * @returns {string} Product name
     */
    getName() {
        return this.product.getName();
    }

    /**
     * Get product brand
     * @returns {string} Product brand
     */
    getBrand() {
        return this.product.getBrand();
    }

    /**
     * Get product image URL
     * @returns {string} Image URL
     */
    getImageUrl() {
        return this.product.getImageUrl();
    }

    /**
     * Get list of applied add-ons including warranty
     * @returns {Array} List of add-on names
     */
    getAddons() {
        return [...this.product.getAddons(), this.warranty.name];
    }

    /**
     * Get warranty details
     * @returns {Object} Warranty information
     */
    getWarrantyDetails() {
        return {
            type: this.warrantyType,
            name: this.warranty.name,
            price: this.warranty.price,
            description: this.warranty.description
        };
    }

    /**
     * Get product details as object
     * @returns {Object} Product details with warranty
     */
    getDetails() {
        return {
            ...this.product.getDetails(),
            price: this.getPrice(),
            description: this.getDescription(),
            addons: this.getAddons(),
            warranty: this.getWarrantyDetails()
        };
    }
}


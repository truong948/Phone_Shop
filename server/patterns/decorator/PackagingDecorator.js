// Pattern: Decorator - Premium packaging add-on
// Adds premium packaging to the product with additional cost and description
export class PackagingDecorator {
    constructor(product, packagingType = 'standard') {
        this.product = product;
        this.packagingType = packagingType;
        this.packagingOptions = {
            standard: {
                name: 'Đóng gói cao cấp',
                price: 500000, // 500,000 VND
                description: 'Hộp đựng cao cấp với thiết kế sang trọng'
            },
            luxury: {
                name: 'Đóng gói sang trọng',
                price: 1000000, // 1,000,000 VND
                description: 'Hộp đựng sang trọng với vật liệu cao cấp và thiết kế độc quyền'
            },
            gift: {
                name: 'Đóng gói quà tặng',
                price: 800000, // 800,000 VND
                description: 'Đóng gói quà tặng với hộp đẹp và dây ruy băng'
            }
        };

        this.packaging = this.packagingOptions[packagingType] || this.packagingOptions.standard;
    }

    /**
     * Get the total price including packaging
     * @returns {number} Total price with packaging
     */
    getPrice() {
        return this.product.getPrice() + this.packaging.price;
    }

    /**
     * Get the enhanced description including packaging
     * @returns {string} Enhanced description
     */
    getDescription() {
        return `${this.product.getDescription()}\n\n🎁 ${this.packaging.name}: ${this.packaging.description}`;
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
     * Get list of applied add-ons including packaging
     * @returns {Array} List of add-on names
     */
    getAddons() {
        return [...this.product.getAddons(), this.packaging.name];
    }

    /**
     * Get packaging details
     * @returns {Object} Packaging information
     */
    getPackagingDetails() {
        return {
            type: this.packagingType,
            name: this.packaging.name,
            price: this.packaging.price,
            description: this.packaging.description
        };
    }

    /**
     * Get product details as object
     * @returns {Object} Product details with packaging
     */
    getDetails() {
        return {
            ...this.product.getDetails(),
            price: this.getPrice(),
            description: this.getDescription(),
            addons: this.getAddons(),
            packaging: this.getPackagingDetails()
        };
    }
}


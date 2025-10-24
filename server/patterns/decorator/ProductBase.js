// Pattern: Decorator - Base product class
// Represents the core product without any add-ons
export class ProductBase {
    constructor(productData) {
        this.id = productData.id;
        this.name = productData.name;
        this.brand = productData.brand;
        this.basePrice = productData.price;
        this.description = productData.description;
        this.imageUrl = productData.imageUrl;
        this.addons = [];
    }

    /**
     * Get the base price of the product
     * @returns {number} Base price in VND
     */
    getPrice() {
        return this.basePrice;
    }

    /**
     * Get the product description
     * @returns {string} Product description
     */
    getDescription() {
        return this.description;
    }

    /**
     * Get product name
     * @returns {string} Product name
     */
    getName() {
        return this.name;
    }

    /**
     * Get product brand
     * @returns {string} Product brand
     */
    getBrand() {
        return this.brand;
    }

    /**
     * Get product image URL
     * @returns {string} Image URL
     */
    getImageUrl() {
        return this.imageUrl;
    }

    /**
     * Get list of applied add-ons
     * @returns {Array} List of add-on names
     */
    getAddons() {
        return [...this.addons];
    }

    /**
     * Get product details as object
     * @returns {Object} Product details
     */
    getDetails() {
        return {
            id: this.id,
            name: this.name,
            brand: this.brand,
            price: this.getPrice(),
            description: this.getDescription(),
            imageUrl: this.imageUrl,
            addons: this.getAddons()
        };
    }
}


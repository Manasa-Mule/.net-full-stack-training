"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email, "Admin");
        this.products = [];
    }
    displayRole() {
        console.log(`${this.name} is an Admin.`);
        console.log(`Role: ${this.role}`);
    }
    addProduct(product) {
        this.products.push(product);
        console.log(`${product.getProductName()} added successfully.`);
    }
    updateProduct(productId, newName, newPrice) {
        const product = this.products.find(p => p.getProductId() === productId);
        if (product) {
            product.setProductName(newName);
            product.setPrice(newPrice);
            console.log("Product updated successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    deleteProduct(productId) {
        const index = this.products.findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            const deletedProduct = this.products.splice(index, 1);
            console.log(`${deletedProduct[0].getProductName()} deleted successfully.`);
        }
        else {
            console.log("Product not found.");
        }
    }
    getProducts() {
        return this.products;
    }
}
exports.Admin = Admin;

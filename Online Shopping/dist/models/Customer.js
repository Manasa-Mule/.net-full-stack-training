"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils = __importStar(require("../utils/ShoppingUtils"));
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email, "Customer");
        this.orders = [];
        this.availableProducts = [];
    }
    displayRole() {
        console.log(`${this.name} is a Customer.`);
        console.log(`Role: ${this.role}`);
    }
    viewProducts(products) {
        this.availableProducts = products;
        console.log("\nAvailable Products:");
        products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }
    placeOrder(productName, quantity = 1, couponCode) {
        const product = this.availableProducts.find(p => p.getProductName().toLowerCase() === productName.toLowerCase());
        if (!product) {
            console.log("Product not found.");
            return;
        }
        if (quantity <= 0 || !Number.isInteger(quantity)) {
            console.log("Invalid quantity.");
            return;
        }
        const discount = couponCode === "SAVE10" ? 10 : 0;
        const total = ShoppingUtils.ShoppingUtils.calculateTotal(product.getPrice(), quantity, discount);
        const order = {
            orderId: ShoppingUtils.ShoppingUtils.generateOrderId(),
            productName: productName,
            quantity: quantity,
            totalAmount: total
        };
        this.orders.push(order);
        console.log("\nOrder Placed Successfully!");
        console.log(`Order ID: ${order.orderId}`);
        console.log(`Product: ${productName}`);
        console.log(`Quantity: ${quantity}`);
        console.log(`Discount: ${discount}%`);
        console.log(`Total Amount: ₹${total}`);
    }
    getOrders() {
        return this.orders;
    }
}
exports.Customer = Customer;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    function calculateDiscount(amount, percentage) {
        return amount * percentage / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity, discountPercentage = 0) {
        const subtotal = price * quantity;
        const discount = calculateDiscount(subtotal, discountPercentage);
        return subtotal - discount;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        return "ORD" + Date.now();
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));

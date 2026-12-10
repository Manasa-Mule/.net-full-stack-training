
import { User } from "./User";
import { Product } from "./Product";
import * as ShoppingUtils from "../utils/ShoppingUtils";

export interface Order {
    orderId: string;
    productName: string;
    quantity: number;
    totalAmount: number;
}

export class Customer extends User {

    private orders: Order[] = [];
    private availableProducts: Product[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email, "Customer");
    }

    public displayRole(): void {
        console.log(`${this.name} is a Customer.`);
        console.log(`Role: ${this.role}`);
    }

    public viewProducts(products: Product[]): void {
        this.availableProducts = products;

        console.log("\nAvailable Products:");

        products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }

    public placeOrder(productName: string): void;

    public placeOrder(productName: string, quantity: number): void;

    public placeOrder(productName: string, quantity: number, couponCode: string): void;

    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        const product = this.availableProducts.find(
            p => p.getProductName().toLowerCase() === productName.toLowerCase()
        );

        if (!product) {
            console.log("Product not found.");
            return;
        }

        if (quantity <= 0 || !Number.isInteger(quantity)) {
            console.log("Invalid quantity.");
            return;
        }

        const discount = couponCode === "SAVE10" ? 10 : 0;

        const total = ShoppingUtils.ShoppingUtils.calculateTotal(
            product.getPrice(),
            quantity,
            discount
        );

        const order: Order = {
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

    public getOrders(): Order[] {
        return this.orders;
    }
}

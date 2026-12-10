
import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {

    private products: Product[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email, "Admin");
    }

    public displayRole(): void {
        console.log(`${this.name} is an Admin.`);
        console.log(`Role: ${this.role}`);
    }

    public addProduct(product: Product): void {
        this.products.push(product);
        console.log(`${product.getProductName()} added successfully.`);
    }

    public updateProduct(productId: number, newName: string, newPrice: number): void {
        const product = this.products.find(p => p.getProductId() === productId);

        if (product) {
            product.setProductName(newName);
            product.setPrice(newPrice);
            console.log("Product updated successfully.");
        } else {
            console.log("Product not found.");
        }
    }

    public deleteProduct(productId: number): void {
        const index = this.products.findIndex(p => p.getProductId() === productId);

        if (index !== -1) {
            const deletedProduct = this.products.splice(index, 1);
            console.log(`${deletedProduct[0].getProductName()} deleted successfully.`);
        } else {
            console.log("Product not found.");
        }
    }

    public getProducts(): Product[] {
        return this.products;
    }
}

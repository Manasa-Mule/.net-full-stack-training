
export class Product {
    private productId: number;
    private productName: string;
    private price: number;

    constructor(productId: number, productName: string, price: number) {
        this.productId = productId;
        this.productName = productName;
        this.setPrice(price);
    }

    public getProductId(): number {
        return this.productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public setProductName(productName: string): void {
        this.productName = productName;
    }

    public getPrice(): number {
        return this.price;
    }

    public setPrice(price: number): void {
        if (price < 0) {
            throw new Error("Price cannot be negative.");
        }

        this.price = price;
    }

    public displayProduct(): void {
        console.log(`ID: ${this.productId}`);
        console.log(`Product: ${this.productName}`);
        console.log(`Price: ₹${this.price}`);
    }
}

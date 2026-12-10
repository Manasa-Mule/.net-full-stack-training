
export namespace ShoppingUtils {

    export function calculateDiscount(
        amount: number,
        percentage: number
    ): number {
        return amount * percentage / 100;
    }

    export function calculateTotal(
        price: number,
        quantity: number,
        discountPercentage: number = 0
    ): number {

        const subtotal = price * quantity;

        const discount = calculateDiscount(
            subtotal,
            discountPercentage
        );

        return subtotal - discount;
    }

    export function generateOrderId(): string {
        return "ORD" + Date.now();
    }
}

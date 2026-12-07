
let customerName = "Manasa";
let customerAge = 21;
let isMember = true;
let largeNumber = 12345678901234567890n; 
let uniqueId = Symbol("customerID");    
console.log("BigInt:", largeNumber);
console.log("Symbol:", uniqueId);
let cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 500, quantity: 2 },
    { name: "Keyboard", price: 1500, quantity: 1 }
];
cart.push({ name: "Headphones", price: 2000, quantity: 1 });

cart.pop();
cart.unshift({ name: "USB Cable", price: 300, quantity: 1 });
cart.shift();
let categories = ["Electronics", "Clothing", "Books"];

console.log("Electronics available:", categories.includes("Electronics"));
console.log("Books position:", categories.indexOf("Books"));
function calculateTotal() {
    let total = 0;

    for (let product of cart) {
        total += product.price * product.quantity;
    }

    return total;
}
let totalAmount = calculateTotal();

if (isMember && totalAmount >= 1000) {
    console.log("You are eligible for a discount!");
} else {
    console.log("No discount available.");
}
let discount = isMember ? 10 : 0;
let itemCount = cart.length;
itemCount++;
console.log("\nShopping Cart");
console.log("Customer:", customerName);
console.log("Age:", customerAge);
console.log("Products:", cart);
console.log("Total Amount:", totalAmount);
console.log("Discount:", discount + "%");
let finalAmount = totalAmount - (totalAmount * discount / 100);
console.log("Final Amount:", finalAmount);
console.log("Updated Item Count:", itemCount);

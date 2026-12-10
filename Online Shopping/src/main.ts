
import { Admin } from "./models/Admin";
import { Customer, Order } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

const admin = new Admin(
    101,
    "Rahul",
    "rahul@gmail.com"
);

const customer = new Customer(
    201,
    "Manasa",
    "manasa@gmail.com"
);

console.log("\n========== USER LOGIN ==========");

admin.login();
customer.login();

console.log("\n========== USER ROLES ==========");

admin.displayRole();
customer.displayRole();

console.log("\n========== ADMIN OPERATIONS ==========");

const laptop = new Product(1, "Laptop", 50000);
const mobile = new Product(2, "Mobile", 20000);
const headphones = new Product(3, "Headphones", 2000);

admin.addProduct(laptop);
admin.addProduct(mobile);
admin.addProduct(headphones);

admin.updateProduct(2, "Smartphone", 25000);

admin.deleteProduct(3);

console.log("\n========== PRODUCT STORAGE ==========");

const productStorage = new Storage<Product>();

admin.getProducts().forEach(product => {
    productStorage.addItem(product);
});

console.log("\nAll Stored Products:");

productStorage.getAllItems().forEach(product => {
    product.displayProduct();
});

console.log("\n========== CUSTOMER OPERATIONS ==========");

customer.viewProducts(productStorage.getAllItems());

console.log("\n========== PLACE ORDERS ==========");

customer.placeOrder("Laptop");

customer.placeOrder("Smartphone", 2);

customer.placeOrder("Laptop", 1, "SAVE10");

console.log("\n========== CUSTOMER STORAGE ==========");

const customerStorage = new Storage<Customer>();

customerStorage.addItem(customer);

console.log("Stored Customer:");
console.log(customerStorage.getItem(0).name);

console.log("\n========== ORDER STORAGE ==========");

const orderStorage = new Storage<Order>();

customer.getOrders().forEach(order => {
    orderStorage.addItem(order);
});

console.log("\nAll Customer Orders:");

console.log(orderStorage.getAllItems());

console.log("\n========== SHOPPING UTILITIES ==========");

console.log(
    "Discount: ₹" + ShoppingUtils.calculateDiscount(5000, 10)
);

console.log(
    "Total: ₹" + ShoppingUtils.calculateTotal(5000, 2, 10)
);

console.log(
    "Generated Order ID: " + ShoppingUtils.generateOrderId()
);

console.log("\n========== APPLICATION COMPLETED ==========");

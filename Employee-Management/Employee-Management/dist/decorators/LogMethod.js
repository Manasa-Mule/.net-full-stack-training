"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log("\n[LOG METHOD DECORATOR]");
        console.log("Method Name:", propertyKey);
        console.log("Method Executed Successfully");
        return originalMethod.apply(this, args);
    };
    return descriptor;
}

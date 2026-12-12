
export function LogMethod(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
): PropertyDescriptor {

    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log("\n[LOG METHOD DECORATOR]");
        console.log("Method Name:", propertyKey);
        console.log("Method Executed Successfully");

        return originalMethod.apply(this, args);
    };

    return descriptor;
}

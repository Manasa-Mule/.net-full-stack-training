"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
function Required(target, propertyKey) {
    const values = new WeakMap();
    Object.defineProperty(target, propertyKey, {
        get: function () {
            return values.get(this);
        },
        set: function (value) {
            if (value === undefined ||
                value === null ||
                (typeof value === "string" && value.trim() === "")) {
                console.log(`[VALIDATION ERROR] ${propertyKey} is required!`);
                return;
            }
            values.set(this, value);
            console.log(`[VALIDATION SUCCESS] ${propertyKey} is valid`);
        },
        enumerable: true,
        configurable: true
    });
}

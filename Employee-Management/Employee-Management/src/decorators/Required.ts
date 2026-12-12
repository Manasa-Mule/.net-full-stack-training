
export function Required(target: any, propertyKey: string): void {

    const values = new WeakMap<object, any>();

    Object.defineProperty(target, propertyKey, {
        get: function () {
            return values.get(this);
        },

        set: function (value: any) {

            if (
                value === undefined ||
                value === null ||
                (typeof value === "string" && value.trim() === "")
            ) {
                console.log(
                    `[VALIDATION ERROR] ${propertyKey} is required!`
                );
                return;
            }

            values.set(this, value);

            console.log(
                `[VALIDATION SUCCESS] ${propertyKey} is valid`
            );
        },

        enumerable: true,
        configurable: true
    });
}

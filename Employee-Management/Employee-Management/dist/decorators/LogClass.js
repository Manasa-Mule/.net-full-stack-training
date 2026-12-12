"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(constructor) {
    console.log("================================");
    console.log("CLASS DECORATOR EXECUTED");
    console.log("Class Name:", constructor.name);
    console.log("================================");
}

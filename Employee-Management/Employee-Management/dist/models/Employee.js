"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const LogClass_1 = require("../decorators/LogClass");
const LogMethod_1 = require("../decorators/LogMethod");
const Required_1 = require("../decorators/Required");
let Employee = class Employee {
    constructor(employeeId, employeeName, email, age, role, skills, phone) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.email = email;
        this.age = age;
        this.role = role;
        this.skills = skills;
        this.phone = phone;
        this.isActive = true;
        this.status = "Active";
        this.address = {
            city: "Ongole",
            state: "Andhra Pradesh"
        };
    }
    displayEmployee() {
        var _a;
        console.log("\n----- EMPLOYEE DETAILS -----");
        console.log("Employee ID:", this.employeeId);
        console.log("Employee Name:", this.employeeName);
        console.log("Email:", this.email);
        console.log("Age:", this.age);
        console.log("Role:", this.role);
        console.log("Skills:", this.skills.join(", "));
        console.log("Status:", this.status);
        console.log("Active:", this.isActive);
        console.log("Phone:", (_a = this.phone) !== null && _a !== void 0 ? _a : "Not Provided");
        console.log("Address:", this.address.city, this.address.state);
    }
    updateSalary(salary) {
        console.log(`${this.employeeName}'s salary updated to ₹${salary}`);
    }
};
exports.Employee = Employee;
__decorate([
    Required_1.Required
], Employee.prototype, "employeeId", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "employeeName", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
__decorate([
    LogMethod_1.LogMethod
], Employee.prototype, "displayEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], Employee.prototype, "updateSalary", null);
exports.Employee = Employee = __decorate([
    LogClass_1.LogClass
], Employee);
exports.default = Employee;

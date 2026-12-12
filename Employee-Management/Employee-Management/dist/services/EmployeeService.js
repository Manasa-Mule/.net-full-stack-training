"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
        console.log(`${employee.employeeName} added successfully!`);
    }
    displayAllEmployees() {
        console.log("\n===== ALL EMPLOYEES =====");
        this.employees.forEach(employee => {
            employee.displayEmployee();
        });
        return this.employees;
    }
    searchEmployee(employeeId) {
        const employee = this.employees.find(emp => emp.employeeId === employeeId);
        if (employee) {
            console.log("Employee Found!");
            employee.displayEmployee();
        }
        else {
            console.log("Employee Not Found!");
        }
        return employee;
    }
    updateSalary(employeeId, salary) {
        const employee = this.employees.find(emp => emp.employeeId === employeeId);
        if (employee) {
            employee.updateSalary(salary);
        }
        else {
            console.log("Employee Not Found!");
        }
    }
    removeEmployee(employeeId) {
        this.employees = this.employees.filter(emp => emp.employeeId !== employeeId);
        console.log("Employee removal operation completed.");
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "displayAllEmployees", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "searchEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "removeEmployee", null);
exports.default = EmployeeService;

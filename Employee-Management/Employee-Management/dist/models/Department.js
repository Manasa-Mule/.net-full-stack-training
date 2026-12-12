"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(departmentId, departmentName) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
        console.log(`${employee.employeeName} added to ${this.departmentName} Department`);
    }
    displayDepartment() {
        console.log("\n----- DEPARTMENT DETAILS -----");
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Total Employees:", this.employees.length);
        this.employees.forEach(employee => {
            console.log(employee.employeeName);
        });
    }
}
exports.Department = Department;
exports.default = Department;

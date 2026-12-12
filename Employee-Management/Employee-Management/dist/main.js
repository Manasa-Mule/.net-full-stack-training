"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
console.log("\n==================================");
console.log("   EMPLOYEE MANAGEMENT SYSTEM");
console.log("==================================");
const employeeService = new EmployeeService_1.default();
const employee1 = new Employee_1.default("EMP101", "Rahul", "rahul@gmail.com", 24, "Developer", ["Java", "TypeScript", "SQL"], "9876543210");
const employee2 = new Employee_1.default("EMP102", "Priya", "priya@gmail.com", 23, "Tester", ["Testing", "Selenium", "SQL"]);
console.log("\n===== ADD EMPLOYEES =====");
employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.displayAllEmployees();
console.log("\n===== SEARCH EMPLOYEE =====");
employeeService.searchEmployee("EMP101");
console.log("\n===== UPDATE SALARY =====");
employeeService.updateSalary("EMP101", 45000);
console.log("\n===== DEPARTMENT MANAGEMENT =====");
const department = new Department_1.default(101, "Information Technology");
department.addEmployee(employee1);
department.addEmployee(employee2);
department.displayDepartment();
console.log("\n===== MANAGER MANAGEMENT =====");
const manager = new Manager_1.default("MGR101", "Suresh", "suresh@gmail.com", 35, ["Leadership", "Management"], 10);
manager.displayManager();
console.log("\n===== REMOVE EMPLOYEE =====");
employeeService.removeEmployee("EMP102");
employeeService.displayAllEmployees();
console.log("\n===== PROPERTY VALIDATION =====");
employee1.employeeName = "";
employee1.email = "updated@gmail.com";
console.log("\n===== TYPESCRIPT TYPES =====");
const employeeRole = "Developer";
const employeeStatus = "Active";
const employeeDetails = {
    employeeId: "EMP103",
    employeeName: "Anjali",
    email: "anjali@gmail.com"
};
console.log("Role:", employeeRole);
console.log("Status:", employeeStatus);
console.log("Employee Object:", employeeDetails);
console.log("\n==================================");
console.log(" APPLICATION EXECUTION COMPLETED");
console.log("==================================");

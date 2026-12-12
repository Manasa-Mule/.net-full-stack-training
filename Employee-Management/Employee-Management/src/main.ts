
import Employee, {
    EmployeeRole,
    EmployeeStatus,
    EmployeeDetails
} from "./models/Employee";

import Department from "./models/Department";

import Manager from "./models/Manager";

import EmployeeService from "./services/EmployeeService";

console.log("\n==================================");
console.log("   EMPLOYEE MANAGEMENT SYSTEM");
console.log("==================================");
const employeeService = new EmployeeService();
const employee1 = new Employee(
    "EMP101",
    "Rahul",
    "rahul@gmail.com",
    24,
    "Developer",
    ["Java", "TypeScript", "SQL"],
    "9876543210"
);
const employee2 = new Employee(
    "EMP102",
    "Priya",
    "priya@gmail.com",
    23,
    "Tester",
    ["Testing", "Selenium", "SQL"]
);
console.log("\n===== ADD EMPLOYEES =====");

employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.displayAllEmployees();
console.log("\n===== SEARCH EMPLOYEE =====");
employeeService.searchEmployee("EMP101");
console.log("\n===== UPDATE SALARY =====");
employeeService.updateSalary("EMP101", 45000);
console.log("\n===== DEPARTMENT MANAGEMENT =====");
const department = new Department(
    101,
    "Information Technology"
);

department.addEmployee(employee1);
department.addEmployee(employee2);

department.displayDepartment();
console.log("\n===== MANAGER MANAGEMENT =====");

const manager = new Manager(
    "MGR101",
    "Suresh",
    "suresh@gmail.com",
    35,
    ["Leadership", "Management"],
    10
);
manager.displayManager();
console.log("\n===== REMOVE EMPLOYEE =====");

employeeService.removeEmployee("EMP102");

employeeService.displayAllEmployees();
console.log("\n===== PROPERTY VALIDATION =====");

employee1.employeeName = "";

employee1.email = "updated@gmail.com";

console.log("\n===== TYPESCRIPT TYPES =====");

const employeeRole: EmployeeRole = "Developer";

const employeeStatus: EmployeeStatus = "Active";

const employeeDetails: EmployeeDetails = {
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

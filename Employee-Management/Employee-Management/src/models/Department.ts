
import Employee from "./Employee";
export class Department {
    departmentId: number;
    departmentName: string;
    employees: Employee[];
    constructor(
        departmentId: number,
        departmentName: string
    ) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.employees = [];
    }
    addEmployee(employee: Employee): void {
        this.employees.push(employee);
        console.log(
            `${employee.employeeName} added to ${this.departmentName} Department`
        );
    }
    displayDepartment(): void {
        console.log("\n----- DEPARTMENT DETAILS -----");

        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);

        console.log("Total Employees:", this.employees.length);

        this.employees.forEach(employee => {
            console.log(employee.employeeName);
        });
    }
}
export default Department;
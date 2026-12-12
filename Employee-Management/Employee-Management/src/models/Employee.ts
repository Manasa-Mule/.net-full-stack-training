
import { LogClass } from "../decorators/LogClass";
import { LogMethod } from "../decorators/LogMethod";
import { Required } from "../decorators/Required";

// Interface
export interface EmployeeDetails {
    employeeId: string;
    employeeName: string;
    email: string;
}

// Type Alias
export type EmployeeRole = "Developer" | "Tester" | "HR";
export type EmployeeStatus = "Active" | "Inactive";
@LogClass
export class Employee implements EmployeeDetails {
    @Required
    employeeId!: string;

    @Required
    employeeName!: string;
    @Required
    email!: string;
    age: number;
    isActive: boolean;
    skills: string[];
    role: EmployeeRole;
    status: EmployeeStatus;
    phone?: string;
    address: { city: string; state: string };
    constructor(
        employeeId: string,
        employeeName: string,
        email: string,
        age: number,
        role: EmployeeRole,
        skills: string[],
        phone?: string
    ) {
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
    @LogMethod
    displayEmployee(): void {
        console.log("\n----- EMPLOYEE DETAILS -----");
        console.log("Employee ID:", this.employeeId);
        console.log("Employee Name:", this.employeeName);
        console.log("Email:", this.email);
        console.log("Age:", this.age);
        console.log("Role:", this.role);
        console.log("Skills:", this.skills.join(", "));
        console.log("Status:", this.status);
        console.log("Active:", this.isActive);
        console.log("Phone:", this.phone ?? "Not Provided");
        console.log("Address:", this.address.city, this.address.state);
    }
    @LogMethod
    updateSalary(salary: number): void {
        console.log(
            `${this.employeeName}'s salary updated to ₹${salary}`
        );
    }
}
export default Employee;
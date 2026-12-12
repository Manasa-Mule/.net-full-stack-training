
import Employee from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";
export class EmployeeService {
    private employees: Employee[] = [];
    @LogMethod
    addEmployee(employee: Employee): void {
        this.employees.push(employee);
        console.log(
            `${employee.employeeName} added successfully!`
        );
    }
    @LogMethod
    displayAllEmployees(): Employee[] {
        console.log("\n===== ALL EMPLOYEES =====");
        this.employees.forEach(employee => {
            employee.displayEmployee();
        });
        return this.employees;
    }
    @LogMethod
    searchEmployee(employeeId: string): Employee | undefined {
        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );
        if (employee) {
            console.log("Employee Found!");
            employee.displayEmployee();
        } else {
            console.log("Employee Not Found!");
        }

        return employee;
    }

    @LogMethod
    updateSalary(employeeId: string, salary: number): void {
        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );
        if (employee) {
            employee.updateSalary(salary);
        } else {
            console.log("Employee Not Found!");
        }
    }
    @LogMethod
    removeEmployee(employeeId: string): void {

        this.employees = this.employees.filter(
            emp => emp.employeeId !== employeeId
        );

        console.log("Employee removal operation completed.");
    }
}

export default EmployeeService;
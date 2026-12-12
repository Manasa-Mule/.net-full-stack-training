
import Employee, { EmployeeRole } from "./Employee";

export class Manager extends Employee {

    teamSize: number;

    constructor(
        employeeId: string,
        employeeName: string,
        email: string,
        age: number,
        skills: string[],
        teamSize: number
    ) {
        super(
            employeeId,
            employeeName,
            email,
            age,
            "HR",
            skills
        );

        this.teamSize = teamSize;
    }

    displayManager(): void {
        console.log("\n----- MANAGER DETAILS -----");

        this.displayEmployee();

        console.log("Team Size:", this.teamSize);
    }
}

export default Manager;
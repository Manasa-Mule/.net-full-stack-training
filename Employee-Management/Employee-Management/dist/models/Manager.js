"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = __importDefault(require("./Employee"));
class Manager extends Employee_1.default {
    constructor(employeeId, employeeName, email, age, skills, teamSize) {
        super(employeeId, employeeName, email, age, "HR", skills);
        this.teamSize = teamSize;
    }
    displayManager() {
        console.log("\n----- MANAGER DETAILS -----");
        this.displayEmployee();
        console.log("Team Size:", this.teamSize);
    }
}
exports.Manager = Manager;
exports.default = Manager;

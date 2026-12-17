
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee';
import { EmployeeList } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, EmployeeList],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboard {

  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.employeeService.getEmployees();
  }

  addEmployee(): void {
    const name = prompt('Enter employee name:');
    if (!name?.trim()) return;

    const email = prompt('Enter employee email:');
    if (!email?.trim()) return;

    const department = prompt('Enter department:');
    if (!department?.trim()) return;

    const designation = prompt('Enter designation:');
    if (!designation?.trim()) return;

    const employee: Employee = {
      id: this.employees.length
        ? Math.max(...this.employees.map(item => item.id)) + 1
        : 1,
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      designation: designation.trim()
    };

    this.employeeService.addEmployee(employee);
    this.loadEmployees();
  }

  editEmployee(employee: Employee): void {
    const name = prompt('Enter employee name:', employee.name);
    if (!name?.trim()) return;

    const email = prompt('Enter employee email:', employee.email);
    if (!email?.trim()) return;

    const department = prompt('Enter department:', employee.department);
    if (!department?.trim()) return;

    const designation = prompt('Enter designation:', employee.designation);
    if (!designation?.trim()) return;

    const updatedEmployee: Employee = {
      ...employee,
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      designation: designation.trim()
    };

    this.employeeService.updateEmployee(updatedEmployee);
    this.loadEmployees();
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id);
      this.loadEmployees();
    }
  }
}

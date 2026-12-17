
import { Injectable } from '@angular/core';
import { Employee, Task } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees: Employee[] = [
    { id: 1, name: 'Rahul', email: 'rahul@gmail.com', department: 'IT', designation: 'Developer' },
    { id: 2, name: 'Priya', email: 'priya@gmail.com', department: 'HR', designation: 'HR Executive' },
    { id: 3, name: 'Arjun', email: 'arjun@gmail.com', department: 'IT', designation: 'Tester' },
    { id: 4, name: 'Sneha', email: 'sneha@gmail.com', department: 'Finance', designation: 'Accountant' },
    { id: 5, name: 'Kiran', email: 'kiran@gmail.com', department: 'IT', designation: 'Designer' }
  ];

  tasks: Task[] = [
    {
      id: 1,
      title: 'Complete Angular Project',
      description: 'Develop the employee management application',
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'Prepare Documentation',
      description: 'Prepare project documentation',
      status: 'Pending'
    },
    {
      id: 3,
      title: 'Application Testing',
      description: 'Test all application modules',
      status: 'Completed'
    }
  ];

  getEmployees(): Employee[] {
    return this.employees;
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addEmployee(employee: Employee): void {
    this.employees.push(employee);
  }

  updateEmployee(updatedEmployee: Employee): void {
    const index = this.employees.findIndex(
      employee => employee.id === updatedEmployee.id
    );

    if (index !== -1) {
      this.employees[index] = updatedEmployee;
    }
  }

  deleteEmployee(id: number): void {
    this.employees = this.employees.filter(
      employee => employee.id !== id
    );
  }
}

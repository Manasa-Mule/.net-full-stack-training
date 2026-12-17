
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { EmployeeService } from '../../services/employee';
import { User } from '../../models/user.model';
import { Task } from '../../models/employee.model';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html'
})
export class EmployeeDashboard {

  user: User | null;
  tasks: Task[] = [];

  constructor(
    private authService: AuthService,
    private employeeService: EmployeeService
  ) {
    this.user = this.authService.getUser();
    this.tasks = this.employeeService.getTasks();
  }
}

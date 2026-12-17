
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html'
})
export class EmployeeList {

  @Input() employees: Employee[] = [];

  @Output() edit = new EventEmitter<Employee>();
  @Output() delete = new EventEmitter<number>();
}

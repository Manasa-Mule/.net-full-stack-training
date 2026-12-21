import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentType, students } from '../../model/student-model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  allStudent: StudentType[] = students;

  maskPhoneNo(phoneNo: string): string {
    return '******' + phoneNo.slice(-4);
  }
  maskEmail(email: string): string {
  const parts = email.split('@');
  return parts[0][0] + '*'.repeat(parts[0].length - 1) + '@' + parts[1];
}
}


import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { students } from '../../model/student-data';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {
  student: any;

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = students.find(s => s.id === id);
  }
}


import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentCard } from '../../components/student-card/student-card';
import { students as studentData } from '../../model/student-data';

@Component({
  selector: 'app-students',
  imports: [RouterLink, StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  students = studentData;

  constructor(private route: ActivatedRoute) {

    this.route.queryParamMap.subscribe(params => {

      const department = params.get('department');

      if (department) {
        this.students = studentData.filter(
          student => student.department === department
        );
      } else {
        this.students = studentData;
      }

    });

  }
}

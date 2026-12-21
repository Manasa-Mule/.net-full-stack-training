import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseType, courses } from '../../model/course-model';

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course.html',
  styleUrl: './course.css'
})
export class Course {
  allCourses = courses;
}

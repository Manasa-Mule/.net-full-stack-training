import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'students',
    pathMatch: 'full'
  },
  {
    path: 'students',
    loadComponent: () => import('./pages/student-list/student-list')
      .then(m => m.StudentList)
  },
  {
    path: 'courses',
    loadComponent: () => import('./pages/course/course')
      .then(m => m.Course)
  }
];

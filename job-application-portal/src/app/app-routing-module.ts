
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home';
import { JobApplicationComponent } from './components/job-application/job-application';
import { Applications } from './components/applications/applications';
import { ApplicationDetails } from './components/application-details/application-details';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'apply', component: JobApplicationComponent },
  { path: 'applications', component: Applications },
  { path: 'applications/:id', component: ApplicationDetails },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app';

import { HeaderComponent } from './components/header/header';
import { HomeComponent } from './components/home/home';
import { JobApplicationComponent } from './components/job-application/job-application';
import { Applications } from './components/applications/applications';
import { ApplicationDetails } from './components/application-details/application-details';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    JobApplicationComponent,
    Applications,
    ApplicationDetails
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

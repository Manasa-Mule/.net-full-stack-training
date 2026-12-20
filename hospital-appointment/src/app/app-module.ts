
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app';

import { Header } from './components/header/header';
import { Home } from './components/home/home';
import { Appointments } from './components/appointments/appointments';
import { AppointmentForm } from './components/appointment-form/appointment-form';
import { AppointmentList } from './components/appointment-list/appointment-list';
import { AppointmentCard } from './components/appointment-card/appointment-card';
import { AppointmentSummary } from './components/appointment-summary/appointment-summary';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [
    AppComponent,
    Header,
    Home,
    Appointments,
    AppointmentForm,
    AppointmentList,
    AppointmentCard,
    AppointmentSummary,
    Footer
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

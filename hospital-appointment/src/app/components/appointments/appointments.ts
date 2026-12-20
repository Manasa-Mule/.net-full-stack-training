import { Component, ViewChild } from '@angular/core';
import { Appointment } from '../../models/appointment';
import { AppointmentForm } from '../appointment-form/appointment-form';

@Component({
  selector: 'app-appointments',
  standalone: false,
  templateUrl: './appointments.html',
  styleUrl: './appointments.css'
})
export class Appointments {

  @ViewChild(AppointmentForm)
  appointmentForm!: AppointmentForm;

  appointments: Appointment[] = [];

  nextId = 1;

  addAppointment(data: Appointment) {

    data.id = this.nextId++;

    this.appointments = [...this.appointments, data];

    alert('Appointment booked successfully!');

  }

  cancelAppointment(id: number) {

    this.appointments = this.appointments.map(item => {

      if (item.id === id) {
        return { ...item, status: 'Cancelled' };
      }

      return item;

    });

  }

  clearForm() {
    this.appointmentForm.resetAppointmentForm();
  }

  focusPatientName() {
    this.appointmentForm.focusPatientName();
  }

}

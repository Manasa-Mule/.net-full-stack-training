
import { Component, EventEmitter, Output, ViewChild, ElementRef } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-form',
  standalone: false,
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {

  @Output() appointmentBooked = new EventEmitter<Appointment>();

  @ViewChild('patientInput') patientInput!: ElementRef;
  @ViewChild('appointmentForm') formReference!: NgForm;

  patientName = '';
  email = '';
  phone = '';
  age: number | null = null;
  gender = '';
  department = '';
  doctor = '';
  date = '';
  time = '';
  reason = '';
  terms = false;

  minDate = new Date().toISOString().split('T')[0];

  departments = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: { [key: string]: string[] } = {
    'General Medicine': ['Dr. Rahul', 'Dr. Priya'],
    'Cardiology': ['Dr. Arjun', 'Dr. Sneha'],
    'Dermatology': ['Dr. Anjali', 'Dr. Kiran'],
    'Orthopedics': ['Dr. Ramesh', 'Dr. Varun'],
    'Neurology': ['Dr. Meera', 'Dr. Sandeep']
  };

  doctorList: string[] = [];

  updateDoctors() {
    this.doctorList = this.doctors[this.department] || [];
    this.doctor = '';
  }

  submitAppointment(form: NgForm) {

    if (form.invalid || !this.terms) {
      return;
    }

    const appointment: Appointment = {
      id: 0,
      patientName: this.patientName,
      email: this.email,
      phone: this.phone,
      age: this.age!,
      gender: this.gender,
      department: this.department,
      doctor: this.doctor,
      date: this.date,
      time: this.time,
      reason: this.reason,
      status: 'Confirmed'
    };

    this.appointmentBooked.emit(appointment);
    this.resetAppointmentForm();
  }

  resetAppointmentForm() {

    this.patientName = '';
    this.email = '';
    this.phone = '';
    this.age = null;
    this.gender = '';
    this.department = '';
    this.doctor = '';
    this.date = '';
    this.time = '';
    this.reason = '';
    this.terms = false;
    this.doctorList = [];

    this.formReference?.resetForm();
  }

  focusPatientName() {
    this.patientInput.nativeElement.focus();
  }

}

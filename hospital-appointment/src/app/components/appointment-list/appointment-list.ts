import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-list',
  standalone: false,
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentList {

  @Input() appointments: Appointment[] = [];

  @Output() cancelAppointment = new EventEmitter<number>();

  searchText = '';
  selectedDepartment = '';

  get filteredAppointments(): Appointment[] {

    return this.appointments.filter(item => {

      const nameMatch = item.patientName
        .toLowerCase()
        .includes(this.searchText.toLowerCase());

      const departmentMatch = this.selectedDepartment === '' ||
        item.department === this.selectedDepartment;

      return nameMatch && departmentMatch;

    });

  }

  departments = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  handleCancellation(id: number) {
    this.cancelAppointment.emit(id);
  }

}

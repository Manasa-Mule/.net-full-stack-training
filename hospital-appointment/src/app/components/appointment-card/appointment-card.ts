import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-card',
  standalone: false,
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.css'
})
export class AppointmentCard {

  @Input() appointment!: Appointment;

  @Output() cancelAppointment = new EventEmitter<number>();

  cancel() {
    this.cancelAppointment.emit(this.appointment.id);
  }

}

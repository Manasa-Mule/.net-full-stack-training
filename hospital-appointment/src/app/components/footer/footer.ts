import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  hospitalName = 'MediCare Hospital';

  contact = '+91 98765 43210';

  email = 'medicare@gmail.com';

  address = 'Hyderabad, Telangana, India';

  year = new Date().getFullYear();

}

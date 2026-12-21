import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  route=inject(Router);
  logout(){
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    this.route.navigate(["/login"])
  }
}

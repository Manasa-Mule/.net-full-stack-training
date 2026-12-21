import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  userDetails={
    username:"",
    password:"",
    role:""
  }
  handleSubmit(){
    alert("login successful");
    console.log(this.userDetails);
    localStorage.setItem("token","ggdgsuvas");

    
  }
}

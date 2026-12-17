
import { Injectable } from '@angular/core';
import { User, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(email: string, password: string): User | null {

    if (email === 'admin@gmail.com' && password === 'Admin@123') {
      const user: User = {
        email,
        role: 'ADMIN',
        name: 'Admin'
      };

      localStorage.setItem('user', JSON.stringify(user));
      return user;
    }

    if (email === 'employee@gmail.com' && password === 'Employee@123') {
      const user: User = {
        email,
        role: 'EMPLOYEE',
        name: 'Employee'
      };

      localStorage.setItem('user', JSON.stringify(user));
      return user;
    }

    return null;
  }

  getUser(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) as User : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  hasRole(role: UserRole): boolean {
    return this.getUser()?.role === role;
  }

  logout(): void {
    localStorage.removeItem('user');
  }
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    this.errorMessage = '';

    if (!this.username || !this.password) {
      this.errorMessage = 'Debes ingresar usuario y contraseña.';
      return;
    }

    if (!/[@]/.test(this.username)) {
      this.errorMessage = 'Correo invalido.';
      return;
    }

    if (this.password.length < 8) {
      this.errorMessage = 'Tu contraseña debe tener al menos 8 caracteres.';
      return;
    }

    if (!/[A-Z]/.test(this.password)) {
      this.errorMessage = 'Tu contraseña debe contener al menos una letra mayúscula.';
      return;
    }

    if (!/[0-9]/.test(this.password)) {
      this.errorMessage = 'Tu contraseña debe contener al menos un número.';
      return;
    }




    const fakeToken = btoa(`${this.username}:${this.password}`).substring(0, 5);
    localStorage.setItem('auth_token', fakeToken);

    console.log('Login successful!');
    console.log('Token almacenado:', fakeToken);

    this.router.navigate(['/Dashboard']);
  }
}

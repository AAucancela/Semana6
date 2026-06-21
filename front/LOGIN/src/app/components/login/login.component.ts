import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';
  error = signal('');
  cargando = signal(false);

  constructor(private auth: AuthService, private router: Router) {}

  ingresar() {
    this.error.set('');
    this.cargando.set(true);

    this.auth.login(this.username, this.password).subscribe({
      next: res => {
        this.cargando.set(false);
        if (res.userId) {
          this.router.navigate(['/preguntas']);
        } else {
          this.error.set(res.message ?? 'Credenciales inválidas');
        }
      },
      error: err => {
        this.cargando.set(false);
        if (err.status === 0) {
          this.error.set('No se puede conectar con el servidor. Verifica que la API esté activa.');
        } else if (err.status === 401 || err.status === 400) {
          this.error.set(err.error?.message ?? 'Usuario o contraseña incorrectos');
        } else {
          this.error.set(`Error inesperado (${err.status}). Intenta nuevamente.`);
        }
      }
    });
  }
}

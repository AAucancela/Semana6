import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PreguntaService } from '../../services/pregunta.service';
import { AuthService } from '../../services/auth.service';
import { Pregunta } from '../../models/pregunta.model';
import { FormularioComponent } from '../formulario/formulario.component';

@Component({
  selector: 'app-lista',
  imports: [CommonModule, FormularioComponent],
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css'
})
export class ListaComponent implements OnInit {
  preguntas: Pregunta[] = [];
  formularioVisible = false;
  seleccionada: Pregunta | null = null;

  constructor(
    private service: PreguntaService,
    private auth: AuthService,
    private router: Router
  ) {}

  get nombreUsuario(): string {
    return this.auth.usuario?.username ?? '';
  }

  ngOnInit() { this.cargar(); }

  cargar() { this.preguntas = this.service.getAll(); }

  mostrarFormulario() {
    this.seleccionada = null;
    this.formularioVisible = true;
  }

  editar(p: Pregunta) {
    this.seleccionada = p;
    this.formularioVisible = true;
  }

  cerrarFormulario() {
    this.formularioVisible = false;
    this.seleccionada = null;
  }

  onGuardar(datos: Omit<Pregunta, 'id'>) {
    if (this.seleccionada) {
      this.service.update(this.seleccionada.id, datos);
    } else {
      this.service.add(datos);
    }
    this.cerrarFormulario();
    this.cargar();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar esta pregunta?')) {
      this.service.delete(id);
      this.cargar();
    }
  }

  cerrarSesion() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}

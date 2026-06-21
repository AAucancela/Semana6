import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Pregunta } from '../../models/pregunta.model';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="form-card">
      <h2>{{ preguntaEditar ? 'Editar' : 'Nueva' }} Pregunta</h2>
      <form (ngSubmit)="guardar()" #f="ngForm">
        <div class="form-group">
          <label>Enunciado *</label>
          <input [(ngModel)]="form.enunciado" name="enunciado" required placeholder="Escribe el enunciado" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Orden *</label>
            <input type="number" [(ngModel)]="form.orden" name="orden" required min="1" placeholder="1" />
          </div>
          <div class="form-group">
            <label>Peso *</label>
            <input type="number" [(ngModel)]="form.peso" name="peso" required min="0" max="100" placeholder="0-100" />
          </div>
        </div>
        <div class="form-group">
          <label>Descripción</label>
          <textarea [(ngModel)]="form.descripcion" name="descripcion" rows="3" placeholder="Descripción opcional"></textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn-primary" [disabled]="f.invalid">
            {{ preguntaEditar ? 'Actualizar' : 'Agregar' }}
          </button>
          <button type="button" class="btn-secondary" (click)="cancelar()">Cancelar</button>
        </div>
      </form>
    </div>
  `,
  styleUrl: './formulario.component.css'
})
export class FormularioComponent implements OnChanges {
  @Input() preguntaEditar: Pregunta | null = null;
  @Output() guardado = new EventEmitter<Omit<Pregunta, 'id'>>();
  @Output() cancelado = new EventEmitter<void>();

  form = { enunciado: '', orden: 1, peso: 10, descripcion: '' };

  ngOnChanges() {
    if (this.preguntaEditar) {
      this.form = {
        enunciado: this.preguntaEditar.enunciado,
        orden: this.preguntaEditar.orden,
        peso: this.preguntaEditar.peso,
        descripcion: this.preguntaEditar.descripcion,
      };
    } else {
      this.resetForm();
    }
  }

  guardar() {
    this.guardado.emit({ ...this.form });
    this.resetForm();
  }

  cancelar() {
    this.resetForm();
    this.cancelado.emit();
  }

  private resetForm() {
    this.form = { enunciado: '', orden: 1, peso: 10, descripcion: '' };
  }
}

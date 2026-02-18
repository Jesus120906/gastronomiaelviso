import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocalesService } from '../../services/locales.service';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {

  enviado = false;

  bar = {
    nombre: '',
    actividad: '',
    lugar: ''
  };

  constructor(private localesService: LocalesService) {}

  enviar(form: any) {

    this.enviado = true;

    if (form.invalid) {
      return;
    }

    this.localesService.agregarLocal(this.bar);

    alert('Bar creado correctamente');

    form.resetForm();
    this.enviado = false;
  }
}

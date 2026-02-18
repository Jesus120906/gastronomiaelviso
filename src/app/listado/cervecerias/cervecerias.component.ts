import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cervecerias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cervecerias.component.html',
  styleUrls: ['./cervecerias.component.css']
})
export class CerveceriasComponent {
  cervecerias = [
    { nombre: 'Cervecería Sur' },
    { nombre: 'La Espuma' },
    { nombre: 'Beer House' }
  ];
}

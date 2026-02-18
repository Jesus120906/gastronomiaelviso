import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-restaurantes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurantes.component.html',
  styleUrls: ['./restaurantes.component.css']
})
export class RestaurantesComponent {
  restaurantes = [
    { nombre: 'Casa Paco' },
    { nombre: 'El Rincón' },
    { nombre: 'Mesón Sevilla' }
  ];
}

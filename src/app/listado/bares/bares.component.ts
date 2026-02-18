import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bares',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bares.component.html',
  styleUrls: ['./bares.component.css']
})
export class BaresComponent {
  bares = [
    { nombre: 'Bar Pepe', lugar: 'Centro' },
    { nombre: 'Bar Andalucía', lugar: 'Avenida' },
    { nombre: 'Bar Plaza', lugar: 'Plaza España' }
  ];
}

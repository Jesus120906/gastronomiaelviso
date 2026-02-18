import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocalesService } from '../../services/locales.service';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado.component.html',
  styleUrls: ['./listado.component.css']
})
export class ListadoComponent implements OnInit {

  categoriaSeleccionada = '';

  bares: any[] = [];
  cervecerias: any[] = [];
  restaurantes: any[] = [];

  constructor(private localesService: LocalesService) {}

  ngOnInit() {
    const datos = this.localesService.obtenerLocales();
    this.bares = datos.bares;
    this.cervecerias = datos.cervecerias;
    this.restaurantes = datos.restaurantes;
  }

  seleccionar(categoria: string) {
    this.categoriaSeleccionada = categoria;
  }

  eliminarTodo(categoria: string) {
    if (confirm('¿Seguro que quieres eliminar todos los elementos?')) {
      this.localesService.eliminarCategoria(categoria);

      const datos = this.localesService.obtenerLocales();
      this.bares = datos.bares;
      this.cervecerias = datos.cervecerias;
      this.restaurantes = datos.restaurantes;
    }
  }
}

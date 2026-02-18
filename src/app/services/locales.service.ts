import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalesService {

  private STORAGE_KEY = 'locales';

  private locales = {
    bares: [
      { nombre: 'Casa Capote', lugar: 'Carretera' },
    ],
    cervecerias: [
      { nombre: 'Los Lilitos', lugar: 'Calle primavera' }
    ],
    restaurantes: [
      { nombre: 'Casa Paco', lugar: 'Calle Andalucía' }
    ]
  };

  constructor() {
    this.cargarDesdeLocalStorage();
  }

  private guardarEnLocalStorage() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.locales));
  }

  private cargarDesdeLocalStorage() {
    const datos = localStorage.getItem(this.STORAGE_KEY);

    if (datos) {
      this.locales = JSON.parse(datos);
    } else {
      this.guardarEnLocalStorage();
    }
  }

  obtenerLocales() {
    return this.locales;
  }

  agregarLocal(nuevoLocal: any) {

    const localFormateado = {
      nombre: nuevoLocal.nombre,
      lugar: nuevoLocal.lugar
    };

    // 🔥 AQUÍ ESTÁ LA CORRECCIÓN
    switch (nuevoLocal.actividad) {

      case 'Cerveceria':
        this.locales.cervecerias.push(localFormateado);
        break;

      case 'Bares':
        this.locales.bares.push(localFormateado);
        break;

      case 'Restaurante':
        this.locales.restaurantes.push(localFormateado);
        break;
    }

    this.guardarEnLocalStorage();
  }

  eliminarCategoria(categoria: string) {

    if (categoria === 'cervecerias') {
      this.locales.cervecerias = [];
    }

    if (categoria === 'bares') {
      this.locales.bares = [];
    }

    if (categoria === 'restaurantes') {
      this.locales.restaurantes = [];
    }

    this.guardarEnLocalStorage();
  }
}

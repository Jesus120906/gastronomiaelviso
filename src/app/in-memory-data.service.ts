import { InMemoryDbService } from 'angular-in-memory-web-api';

export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const platos = [
      { id: 1, nombre: 'Gazpacho', descripcion: 'Sopa fría tradicional' },
      { id: 2, nombre: 'Flamenquín', descripcion: 'Carne enrollada frita' }
    ];
    return { platos };
  }
}

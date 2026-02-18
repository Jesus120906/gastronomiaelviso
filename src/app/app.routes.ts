import { Routes } from '@angular/router';

import { InicioComponent } from './components/inicio/inicio.component';
import { ListadoComponent } from './components/listado/listado.component';
import { FormularioComponent } from './components/formulario/formulario.component';

import { BaresComponent } from './listado/bares/bares.component';
import { CerveceriasComponent } from './listado/cervecerias/cervecerias.component';
import { RestaurantesComponent } from './listado/restaurantes/restaurantes.component';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },

  { path: 'inicio', component: InicioComponent },
  { path: 'listado', component: ListadoComponent },
  { path: 'formulario', component: FormularioComponent },

  { path: 'bares', component: BaresComponent },
  { path: 'cervecerias', component: CerveceriasComponent },
  { path: 'restaurantes', component: RestaurantesComponent }
];

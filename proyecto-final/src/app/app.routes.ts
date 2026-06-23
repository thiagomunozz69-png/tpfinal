
import { Routes } from '@angular/router';
import { Contacto } from './pages/contacto/contacto';
import { Inicio } from './pages/inicio/inicio';
import { Productos } from './pages/productos/productos';
import { NotFound } from './pages/not-found/not-found';
import { Nosotros } from './pages/nosotros/nosotros';
export const routes: Routes = [
{ path: '', component: Inicio }, // / → inicio
{ path: 'productos', component: Productos }, // /productos
{ path: 'contacto', component: Contacto }, // /contacto
{ path: 'nosotros', component: Nosotros },
{ path: '**', component: NotFound }, // cualquier otra URL


]
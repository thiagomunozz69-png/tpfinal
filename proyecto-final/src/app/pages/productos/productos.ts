import { Component } from '@angular/core';

import { Producto } from '../../models/producto/producto';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-productos',
    standalone: true,

  imports: [CommonModule,ProductCard],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  productos: Producto[] = [
{ id: 1, nombre: 'DOG HOODIE', precio: 3500, descripcion: 'Slim Fit Hoodie Dog', imagen: 'img/hoodiedog.webp' },
{ id: 2, nombre: 'BOX TEE', precio: 12000, descripcion: 'Tee Oversize Box', imagen: 'img/teebox.webp' },
{ id: 3, nombre: 'PEACE HOODIE', precio: 12000, descripcion: 'Slim fit Hoodie Peace', imagen: 'img/peacehoodie.webp' },
{ id: 4, nombre: 'TIGER TEE', precio: 12000, descripcion: 'Tee Oversize Tiger', imagen: 'img/tigertee.webp' },
// ... completar con los productos del tema elegido
];
onAgregar(producto: Producto) {
    console.log('Agregado:', producto);
  }
}

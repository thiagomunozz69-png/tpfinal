import { Component } from '@angular/core'
import { Input, Output, EventEmitter } from '@angular/core';
import { Producto } from '../../models/producto/producto';
@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() producto!: Producto;
  @Output() agregarAlCarrito = new EventEmitter<Producto>();


  onAgregar() {
    this.agregarAlCarrito.emit(this.producto);
  }

  contador(){
this.contador

}
}
import { Component, EventEmitter, Output} from '@angular/core';
import { Product } from '../../Interface/product';


@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent {

    id: number = 0;
    nombre: String = '';
    precio: number = 0;

    @Output() productCreated: EventEmitter<Product> = new EventEmitter<Product>();

  onProductCreated() {
    const product: Product = {
        id: this.id,
        nombre: this.nombre,
        precio: this.precio
    }

    this.productCreated.emit(product); 
  }

}

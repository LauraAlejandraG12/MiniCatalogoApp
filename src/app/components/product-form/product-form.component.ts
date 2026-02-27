import { Component, EventEmitter, Output} from '@angular/core';


@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent {

    id: number = 0;
    nombre: String = '';
    precio: number = 0;

    @Output() productCreated: EventEmitter<any> = new EventEmitter();

  onProductCreated() {
    const product = {
        id: this.id,
        nombre: this.nombre,
        precio: this.precio
    }

    this.productCreated.emit(product); 
  }

}

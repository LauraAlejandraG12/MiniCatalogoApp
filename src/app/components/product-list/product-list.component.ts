import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../Interface/product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {

  @Input() products: Product[] = [];

   @Output() deleteProduct = new EventEmitter();
    
   onDeleteProduct(id: number){
    this.deleteProduct.emit(id);
   }
}

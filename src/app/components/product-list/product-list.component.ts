import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {

  @Input() products: any[] = [];

   @Output() deleteProduct: EventEmitter<any> = new EventEmitter();
    
   onDeleteProduct(id: number){
    this.deleteProduct.emit(id);
   }
}

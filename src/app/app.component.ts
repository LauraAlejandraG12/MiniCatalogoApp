import { Component } from '@angular/core';
import { Product } from './Interface/product';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

      products: Product[] = [];
      id = 1;

      addProducts(product: Product){
        product.id = this.id;
        this.id++;

        this.products.push(product)
      }

      deleteProduct(id: number){
        this.products = this.products.filter(product => product.id !== id)
      }
      
}

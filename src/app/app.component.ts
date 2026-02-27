import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

      products: any[] = [];
      id = 1;

      addProducts(product: any){
        product.id = this.id;
        this.id++;

        this.products.push(product)
      }

      deleteProduct(id: number){
        this.products = this.products.filter(product => product.id !== id)
      }
      
}

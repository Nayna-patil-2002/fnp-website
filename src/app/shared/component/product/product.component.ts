import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/product';
import { products } from '../../const/product';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
 productArr:Array<Iproduct>=products
 isFav: boolean = false;
  constructor() { }

  ngOnInit(): void {
  }

  toggleFav(){
   this.isFav=!this.isFav
  }

}

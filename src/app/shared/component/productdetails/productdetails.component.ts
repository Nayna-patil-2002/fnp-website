import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Iproduct } from '../../models/product';
import { ProductService } from '../service/product.service';

@Component({
  selector: 'app-productdetails',
  templateUrl: './productdetails.component.html',
  styleUrls: ['./productdetails.component.scss']
})
export class ProductdetailsComponent implements OnInit {

  
  productInfo!:Iproduct;
  productId!:string;
  selectedImage!:string;
  constructor(
    private _routes:ActivatedRoute,
    private _productSrvice:ProductService
  ) { }

  ngOnInit(): void {
    // console.log(this._routes.snapshot.params['_id'])
    this.getProductDetails()
  }
   getProductDetails(){
     this.productId=this._routes.snapshot.params['_id']
     if(this.productId){
      this._productSrvice.fetproductDetails(this.productId)
        .subscribe({
          next:data=>{
            this.productInfo=data
            console.log(this.productInfo)
            this.selectedImage = this.productInfo.images[0]
          },
          error:err=>{
            console.log(err)
          }
        })
     }
   }
  

}

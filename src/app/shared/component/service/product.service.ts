import { Injectable } from '@angular/core';
import { Iproduct } from '../../models/product';
import { products } from '../../const/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  prosuctArr:Array<Iproduct>=products
  constructor(

  ) { }

  fetproductDetails(id:string):Observable<Iproduct>{
    let productObj=this.prosuctArr.find(p=>p._id===id)as Iproduct

    return of(productObj)
  }


}

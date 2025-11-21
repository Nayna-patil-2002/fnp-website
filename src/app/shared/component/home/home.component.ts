import { Component, OnInit } from '@angular/core';
import { Ihome } from '../../models/homeinfo';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
   homeInfoArr:Array<Ihome>=[
    {
      id:"01",
      icon:"bi bi-pencil-square",
      title:"Enquiry Form",
      content:"Fill in the form & our gifting expert will reach out to you"
    },
     {
      id:"02",
       icon:"bi bi-telephone",
      title:"An Overview Call",
      content:"A quick call to help us understand your requirements"
    },
     {
      id:"03",
       icon:"bi bi-gift",
      title:"Choose Your Gifts",
      content:"Review our catalogue to place your order or customise any gift"
    },
     {
      id:"04",
       icon:"bi bi-truck",
      title:"Express Delivery",
      content:"We will handcraft & deliver your order as per your instructions"
    },
    

   ]
  constructor() { }

  ngOnInit(): void {
  }

}

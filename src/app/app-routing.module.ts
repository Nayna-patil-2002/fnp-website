import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/component/home/home.component';
import { AboutComponent } from './shared/component/about/about.component';
import { ContactComponent } from './shared/component/contact/contact.component';
import { ProductComponent } from './shared/component/product/product.component';
import { ProductdetailsComponent } from './shared/component/productdetails/productdetails.component';

const routes: Routes = [
  {
    path: "",
    redirectTo: "home",
    pathMatch: "full"
  },
  {
    path:"home",
    component:HomeComponent
  },
  {
    path:"about",
    component:AboutComponent
  },
 {
  path:"contact",
  component:ContactComponent
 },
 {
  path:"product",
  component:ProductComponent
 },
 {
  path:"product/:_id",
  component:ProductdetailsComponent
 }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

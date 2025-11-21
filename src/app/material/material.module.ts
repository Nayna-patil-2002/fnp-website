import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatButtonModule,
     MatInputModule,
     MatCardModule
  ],
  exports:[
    
    MatFormFieldModule,
    MatButtonModule,
     MatInputModule,
     MatCardModule
  ]
})
export class MaterialModule { }

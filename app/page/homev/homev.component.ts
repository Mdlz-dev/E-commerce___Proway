import { Component, OnInit } from '@angular/core';
import { SendingService } from 'src/app/services/sending.service';
import { FormGroup, FormControl } from '@angular/forms';
import { produit } from 'src/app/services/prod.model';

@Component({
  selector: 'app-homev',
  templateUrl: './homev.component.html',
  styleUrls: ['./homev.component.scss']
})
export class HomevComponent {
 
  form_prod_get:any;
  produits!:produit[];
  constructor( public sending:SendingService ){
    this.form_prod_get = new FormGroup({
      token: new FormControl(),
  
   
  })
  this.prod_get();

  }
prod_get(){
  this.form_prod_get.get('token').setValue(this.sending.token);
  this.sending.prod_get(this.form_prod_get.value).subscribe(
    async (res:any) =>{
      this.produits= res ;
      //console.log(this.produits);

});
}
}
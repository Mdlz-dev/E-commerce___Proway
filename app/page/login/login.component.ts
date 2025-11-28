import { Component, OnInit } from '@angular/core';
import { getMaxListeners } from 'cluster';
import{ Router} from'@angular/router';
import { SendingService } from 'src/app/services/sending.service';
import { FormGroup, FormControl } from '@angular/forms';
import { async } from '@angular/core/testing/testing';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'] ,
})
export class LoginComponent  {
 user_email:string="";
 user_password:string="";
 user_conf_password:string="";
 user_type:number=0;
 loaded:boolean=false;
 label:string="";
 label1:string="";
 divloginv:boolean=true;

 form_user_new:any;
 form_user_auth:any;
 constructor(private rtr:Router , public sending:SendingService ){ 
  
} 

ngOnInit(){
   this.form_user_new = new FormGroup({
    user_email : new FormControl(),
    user_password : new FormControl(),
    user_type: new FormControl(),
    token: new FormControl(),

  
  });
  this.form_user_auth= new FormGroup({
    user_email : new FormControl(),
    user_password : new FormControl(),
    token: new FormControl(),
  });
 } 
creer_ciompte(){
this.form_user_new.get('user_email').setValue(this.user_email);
this.form_user_new.get('user_password').setValue(this.user_password);
this.form_user_new.get('user_type').setValue(this.user_type);
this.form_user_new.get('token').setValue(this.sending.token);

this.sending.user_new(this.form_user_new.value).subscribe(
  async (res:any)=> {
 //resultat recu par le champ
  alert (res);
  this.user_email="";
  this.user_password="";
  this.user_conf_password="";
  this.user_type=0;
  this.divloginv=true;
  }
  );
  
}

new_count(){
this.divloginv=!this.divloginv ;
}

login(){
  this.form_user_auth.get('user_email').setValue(this.user_email);
  this.form_user_auth.get('user_password').setValue(this.user_password);
  this.form_user_auth.get('token').setValue(this.sending.token);

    this.sending.user_auth(this.form_user_auth.value).subscribe(
    async (res:any)=>{
    if(res==1){
      this.rtr.navigate(['/homev']);

    }

   if(res==2){
      this.rtr.navigate(['/home']);

    
    }
  });
}

} 



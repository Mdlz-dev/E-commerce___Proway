import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from './user.model';
import { produit } from './prod.model';

@Injectable({
  providedIn: 'root'
})
export class SendingService {

public server = "http://127.0.0.1/backcom/";
token:string="pro20way23";

constructor(private http:HttpClient) { }

user_new(credentials:User){
 return this.http.post(this.server+'user_new.php',credentials)
}
user_auth(credentials:User){
  return this.http.post(this.server+'user_auth.php',credentials)
}
prod_new(credentials:produit){
  return this.http.post(this.server+'prod_new.php',credentials)
}
prod_update(credentials:produit){
  return this.http.post(this.server+'prod_update.php',credentials)
}
prod_get(credentials:produit){
  return this.http.post(this.server+'prod_get.php',credentials)
}
}
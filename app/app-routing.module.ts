import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './page/home/home.component';
import { LoginComponent } from './page/login/login.component';
import { HomevComponent } from './page/homev/homev.component';
import { AdminProductsComponent } from './page/admin-products/admin-products.component';
import { ProductListComponent } from './page/product-list/product-list.component';
import { CartComponent } from './page/cart/cart.component';

const routes: Routes = [
  {path:'login', component :LoginComponent},
  {path:'home', component:HomeComponent},
  {path:'homev', component:HomevComponent},
  {path:'admin-products', component:AdminProductsComponent},
  {path:'products', component:ProductListComponent},
  {path:'cart', component:CartComponent},
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],

  exports: [RouterModule]
})
export class AppRoutingModule { }

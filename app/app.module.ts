import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InscrptionComponent } from './page/inscrption/inscrption.component';
import { HomeComponent } from './page/home/home.component';
import { LoginComponent } from './page/login/login.component';
import { FooterComponent } from './include/footer/footer.component';
import { NavigationComponent } from './include/navigation/navigation.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatGridListModule} from '@angular/material/grid-list'; 
import {FormsModule} from '@angular/forms'
import { HttpClientModule } from '@angular/common/http';
import { HomevComponent } from './page/homev/homev.component';
import {MatToolbarModule} from '@angular/material/toolbar';
import { AdminProductsComponent } from './page/admin-products/admin-products.component';
import { ProductListComponent } from './page/product-list/product-list.component';
import { CartComponent } from './page/cart/cart.component';

@NgModule({
  declarations: [
    AppComponent,
    InscrptionComponent,
    HomeComponent,
    LoginComponent,
    FooterComponent,
    NavigationComponent,
    HomevComponent,
    AdminProductsComponent,
    ProductListComponent,
    CartComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NoopAnimationsModule,
    MatInputModule,
    MatButtonModule,  
    MatIconModule,
    FormsModule,
    HttpClientModule,
    MatToolbarModule,
    MatGridListModule,
  ],
  providers: [HttpClientModule],
  bootstrap: [AppComponent]
})
export class AppModule { }

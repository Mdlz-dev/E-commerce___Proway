import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './page/home/home.component';
import { LoginComponent } from './page/login/login.component';
import { HomevComponent } from './page/homev/homev.component';

const routes: Routes = [
  
  {path:'login', component :LoginComponent},
  {path:'home', component:HomeComponent},
  {path:'homev', component:HomevComponent},
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],

  exports: [RouterModule]
})
export class AppRoutingModule { }

import { RouterModule, Routes } from '@angular/router';
import { ProductList } from './components/Product-list/product-list';
import { OrdersComponent } from './components/orders-component/orders-component';
import { Login } from './components/Login/login';
import { Component,NgModule } from '@angular/core';
import { Register } from './components/Register/register';
import { Product } from './models/product';
import { OrderItemComponent } from './components/order-item-component/order-item-component';


export const routes: Routes = [
    { path:'login',component: Login},
    {path :'register',component:Register},
    {path:'orders',component:OrdersComponent},
    {path:'orderitems',component:OrderItemComponent},
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'**',redirectTo:'login'}
];

@NgModule({
    imports:[RouterModule.forRoot(routes)],
    exports:[RouterModule]
})
export class AppRoutingModule{}

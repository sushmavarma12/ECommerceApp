import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Login } from './components/Login/login';
import { Register } from "./components/Register/register";
import { Auth } from './services/auth';
import { ProductList } from "./components/Product-list/product-list";
import { Cart } from "./components/cart/cart";
//import { OrdersComponents } from "./components/orders-component/orders-components/orders-components";
import { OrdersComponent } from "./components/orders-component/orders-component";
import { OrderItemComponent } from './components/order-item-component/order-item-component';

@Component({
  selector: 'app-root',
  standalone: true ,
  imports: [RouterLink, RouterOutlet, Login, Register, ProductList, Cart, OrdersComponent, OrderItemComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ECommerceApp');
}

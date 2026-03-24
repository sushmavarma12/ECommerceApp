import { Component, OnInit } from '@angular/core';
import { OrderS } from '../../services/order.service'; 
import { CommonModule, NgForOf } from '@angular/common';
//import { OrderService } from '../../services/order-service/order-service';
import { OrderModel } from '../../models/order.model';
import { Orderitems } from '../../models/orderitems';
import { error } from 'console';


@Component({
  selector: 'app-orders-component',
  imports: [CommonModule],
  templateUrl: './orders-component.html',
  styleUrl: './orders-component.css',
})
export class OrdersComponent implements OnInit {
orders:OrderModel[]=[];
  //orders!: import("c:/Users/SUSHMA/ECommerceApp/src/app/models/orderitems").Orderitems[];
constructor(private orderService:OrderS ){}
ngOnInit(): void {
  this.loadOrders();
}
loadOrders():void
{
this.orderService.getOrders().subscribe( {next: (data: OrderModel[]) => {
 console.log(data);
  this.orders = data; 
},
 error:(err) => {
  console.error('Eroor fetching Orders:', err);
 }
  //this.orders=JSON.parse(localStorage.getItem('Orders')||'[]');
});
}
}

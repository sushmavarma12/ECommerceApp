//import { Injectable } from '@angular/core';

//@Injectable({
  //providedIn: 'root',
//})
//export class OrderModel {
  
export interface OrderModel{
  orderId :number,
    userId : number,
    orderdate: Date,
    totalamount:number,
    status: string,
}

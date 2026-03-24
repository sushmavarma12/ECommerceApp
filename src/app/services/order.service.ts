import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
//import { Orderitems } from '../models/orderitems';
import { HttpClient} from '@angular/common/http';
import { OrderModel } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderS{
  private apiUrl="http://localhost:5025/api/Orders";
  constructor(private http:HttpClient){}
  getOrders():Observable<OrderModel[]>{
    return this.http.get<OrderModel[]>(this.apiUrl);
  }
  CreateOrders(order:OrderModel):Observable<OrderModel[]>{
    return this.http.post<OrderModel[]>(this.apiUrl,order);
  }
  
}

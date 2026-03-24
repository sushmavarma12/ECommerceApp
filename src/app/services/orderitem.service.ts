import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Orderitems } from '../models/orderitems';

@Injectable({
  providedIn: 'root',
})
export class OrderitemService {
  private apiUrl='http://localhost:5025/api/OrderItems';
  constructor(private http:HttpClient){}
  getOderItem():Observable<Orderitems[]>{
    return this.http.get<Orderitems[]> (this.apiUrl);
  }
  CreateOrderItem(OrdersItems:Orderitems):Observable<Orderitems[]>{
    return this.http.post<Orderitems[]>(this.apiUrl,OrdersItems);
  }
  
}

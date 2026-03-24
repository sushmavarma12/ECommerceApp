import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem } from '../models/cart-item';
@Injectable({
  providedIn: 'root',
})
export class Cartservice {
  private apiUrl="http://localhost:5025/api/CartItems";
  constructor(private http:HttpClient){}
  getCart():Observable<CartItem[]>{
    return this.http.get<CartItem[]>(this.apiUrl);
  }
  addItem (productid:number,quantity:number=1):Observable<CartItem>{
    return this.http.post<CartItem>(this.apiUrl,{productid,quantity});
  }
  removeItem(CartItemid:number):Observable<void>{
    return this.http.delete<void>('${this.apiUrl}/$(cartItemId}');
  }
}

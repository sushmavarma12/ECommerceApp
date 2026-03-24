import { Component, OnInit } from '@angular/core';
import { CartItem } from '../../models/cart-item';
import { Cartservice } from '../../services/cartservice';
//import { Cartservice } from '../../services/cartservice/cartservice';
//import { NgForOf } from "../../../../node_modules/@angular/common/types/_common_module-chunk";
import { CommonEngine } from '@angular/ssr/node';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartItems:CartItem[]=[]
  constructor(private cartService:Cartservice){}
  ngOnInit(): void {
    this.loadCart();
  }
  loadCart():void{
    this.cartService.getCart().subscribe((items: CartItem[])=>this.cartItems=items);
  }
  removeItem(id:number):void{
    this.cartService.removeItem(id).subscribe(()=>this.loadCart);
  }
    
    }
    
  


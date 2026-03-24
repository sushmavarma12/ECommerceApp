import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { OrderitemService } from '../../services/orderitem.service';
import { Orderitems } from '../../models/orderitems';
//import { CommonModule, NgForOf } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-order-item-component',
  imports: [CommonModule],
  templateUrl: './order-item-component.html',
  styleUrl: './order-item-component.css',
})
export class OrderItemComponent  implements OnInit{
  Orderitem:Orderitems[]=[];

  constructor(private oderitemService:OrderitemService){}
  ngOnInit(): void {
    this.loadOrderItemComponent();
  }
  loadOrderItemComponent():void{
    this.oderitemService.getOderItem().subscribe((data:Orderitems[]) =>{
      this.Orderitem=data;
    });
  }

}

import { Product } from "./product";
//export class CartItem {

//}
export interface CartItem{
//[x: string]: any;
    cartId:number;
    productid:Product;
    quantity:number;
}

import { Component, OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { NewProductService} from "../../services/newproduct.service";
import { Product } from "../../models/product";

@Component({
 selector: 'app-product-lists',
 standalone:true,
 imports: [CommonModule],
 templateUrl: './product-list.html',
 styleUrl: './product-list.css',
})   
export class ProductList implements OnInit {
    produts:Product[]=[];
constructor(private productService:NewProductService){}
ngOnInit(): void {
    this.productService.getProducts().subscribe((data:Product[])=>{
        this.produts=data;
    });
}
}



import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs"
import { Product } from "../models/product";
@Injectable({
    providedIn: 'root',
})
export class ProductService {
private apiUrl='http://localhost:5025/api/Products';
constructor(private http:HttpClient){}
//get all products
getProducts():Observable<Product[]>{
    return this.http.get<Product[]>(this.apiUrl);
}
//get single product by id 
getProduct(id:number):Observable<Product>{
    return this.http.get<Product>('${this.apiUrl}/${id}');
}
addProduct(Product:Product):Observable<Product>{
    return this.http.post<Product>(this.apiUrl,Product);

}
updateProduct(id:number,product:Product):Observable<void>{
    return this.http.get<void>('${this.apiUrl}/${id}');
}
deleteProduct(id:number):Observable<void>{
    return this.http.delete<void>('${this.apiUrl}/${id}');
}


}



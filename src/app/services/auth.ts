import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductService } from "./product.service";
import { User } from "../models/user";
    @Injectable({
        providedIn: 'root',
    })

export class Auth {
    private apiUrl='http://localhost:5025/api/Auth/register';
    constructor(private http:HttpClient){}

    register(user:User):Observable<User>{

        return this.http.post<User>('${this.apiUrl}/register',user);
    }
    login(credentails:{email:string;password:string}):Observable<any>{
        
        return this.http.post<any>('${this.apiUrl}/login',credentails);

    }
    saveToken(token:string):void{
        localStorage.setItem('jwtToken',token);
    }
    getToken():string|null{
        return localStorage.getItem('jwtToken');
    }
    logout():void{
        localStorage.removeItem('jwtToken');
    }
}

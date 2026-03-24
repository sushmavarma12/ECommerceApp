import { Component } from "@angular/core";
import { Auth } from "../../services/auth";
import { FormsModule } from "@angular/forms";
import { response } from "express";
@Component({
    selector: 'app-Login',
    imports: [FormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css',
})

export class Login {
    email='';
    password='';
    constructor(private authService:Auth){}
    login():void{
        this.authService.login({email:this.email,password:this. password})
        .subscribe(response =>{
            this.authService.saveToken(response.token);
            alert('Login Successful');
        });
    }
}

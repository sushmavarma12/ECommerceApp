import {Component, isStandalone } from '@angular/core';
import { User } from '../../models/user';
import { error } from 'console';
import { Auth } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
@Component({
    selector: 'app-register',
    standalone:true ,
    imports : [CommonModule,FormsModule],
    templateUrl: './register.html',
    styleUrl: './register.css',
})
export class Register {
    user :User={
        userId:0,
        name:' ',
        email : ' ',
        passwordHash : ' ',
        role : 'user',
        createdAt: new Date(),
    };
    constructor(private auth:Auth){}
    register():void{
        this.auth.register(this.user).subscribe({
            next:() =>{
                alert('Registration Succesfull');
            },
            error:() => alert('Registration failed')
        })
    }
}

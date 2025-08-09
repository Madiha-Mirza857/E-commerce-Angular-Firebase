import { Component } from '@angular/core';
import { UserAuthService } from '../services/user-auth-service';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-registration-component',
  imports: [ReactiveFormsModule,NgIf,RouterLink],
  templateUrl: './registration-component.html',
  styleUrl: './registration-component.css'
})
export class RegistrationComponent {
 
  form:FormGroup;
  constructor(public userAuth:UserAuthService,private route:Router){
    this.form=userAuth.form;
    
    console.log(this.form);
  }
  

  ngOnInit(){
  this.form.reset();    
  }

  OnSubmit(){
    console.log(this.form);
  }
  LoginWithGoogle(){
    this.userAuth.signInwithGoogle();
  }
  async loginWithUsernameAndPassword(){
    const login=  await this.userAuth.signIn();
    if(login){this.route.navigate(['/admin-dashboard']);}
      
  }
}

import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink,RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common'; 
import { FormGroup } from '@angular/forms';
import { UserAuthService } from '../services/user-auth-service';
@Component({
  selector: 'app-sigup-form-component',
  imports: [ReactiveFormsModule,NgIf,RouterLink],
  templateUrl: './sigup-form-component.html',
  styleUrl: './sigup-form-component.css'
})
export class SigupFormComponent {
  form:FormGroup;
  constructor(public userAuth:UserAuthService){
    this.form=userAuth.form;
    
    console.log(this.form);
  }
  ngOnInit(){
 this.form.reset();  
  }

  CreateAccount(){
    this.userAuth.createUserWithEmailAndPassword();
  }

}

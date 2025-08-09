import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserAuthService } from '../services/user-auth-service';

@Component({
  selector: 'app-admin-panel-component',
  imports: [NgIf,ReactiveFormsModule],
  templateUrl: './admin-panel-component.html',
  styleUrl: './admin-panel-component.css'
})
export class AdminPanelComponent {
  form:FormGroup;
 constructor(public userAuth:UserAuthService,private route:Router){
    this.form=userAuth.form;
    
    console.log(this.form);
  }

 async login() {
  const result = await this.userAuth.signIn(); // make signIn() return a Promise

  if (result) {
    this.route.navigate(['/admin-dashboard']);
  }
}

}

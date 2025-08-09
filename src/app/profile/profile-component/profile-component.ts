import { ChangeDetectorRef, Component, } from '@angular/core';
import { ProfileService } from '../profile-service';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-component',
  imports: [NgIf,ReactiveFormsModule],
  templateUrl: './profile-component.html',
  styleUrl: './profile-component.css'
})
export class ProfileComponent {
  addressform:FormGroup;
 constructor(private profileService:ProfileService,private cd:ChangeDetectorRef,private route:Router){
 this.addressform= this.profileService.addressform;
 console.log(this.addressform);

 }
user: any = {};


 ngOnInit() {
  this.profileService.fetchUser().then((user: any) => {
    if (user && user.email) {
      this.user = {
        email: user.email,
        address: user.address,
        fullName: user.fullName,
        phone: user.phone,
        postalCode: user.postalCode,
        city: user.city
      };
      this.cd.detectChanges();
    } else {
      console.log("No user found. Redirecting...");
      this.route.navigate(['/login']);
    }
  }).catch(err => {
    console.error("Error in fetching user:", err);
    this.route.navigate(['/login']);
  });
}


  onSubmit() {
    if (this.addressform.valid) {
      if(this.isEdit==true){this.profileService.updateData();
      
       this.user = this.addressform.value;
      this.isEdit = false;
      this.addressform.reset();
        alert('Profile updated successfully');
      }
      else if (this.isEdit==false){this.profileService.addDataToFirebase();
         this.user = this.addressform.value;
         
        alert('Profile added successfully');

      }
    
    } else {
      this.addressform.markAllAsTouched();
    }
  }
  isEdit=false;
  edit(){
    this.addressform.patchValue({
      fullName: this.user.fullName,
      email: this.user.email,
      address: this.user.address,
      city: this.user.city,
      phone: this.user.phone,
      postalCode: this.user.postalCode
    });
    this.isEdit=true;
  
  }
}


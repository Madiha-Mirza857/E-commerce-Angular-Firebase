import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';
import { FormsModule,ReactiveFormsModule  } from '@angular/forms';
import { formatDate, NgFor, NgIf } from '@angular/common';
import { CartService } from '../cart/cart-service';
import { ProfileService } from '../profile/profile-service';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../product/product-service';
import { OrderService } from '../orders/order-service';

import { Timestamp } from '@angular/fire/firestore';
import { UserHeader } from "../shared/user-header/user-header";


@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, NgIf, FormsModule, RouterLink, NgFor, UserHeader],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {
  

 

   cart:any[]=[];
  profile:any={};
  

   constructor(private orderService:OrderService,private productService:ProductService,private cd:ChangeDetectorRef,private route :Router,private profileService:ProfileService,private cartservice:CartService) { 

     this.cart=this.cartservice.getCart();
     this.profile=this.profileService.fetchUser();
     console.log(this.profile,'profile');
     console.log(this.cart,'cart');
   }
   removeItem(id:string){
    this.cartservice.deleteFromCart(id);
    this.cart=this.cartservice.getCart();
     }
 user={
  email: '',
  address: '',
  fullName: '',
  phone: '',
  postalCode: '',
  city: ''
 };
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
 getTotal():number{
  let total=0;
    for(let x of this.cart){
      total+=x.price*x.quantity;  
    }
    return total;
  }

  placeOrder(){
    for(let product of this.cart){
    const updatedQuantity=product.stock-product.quantity; 
    this.productService.updateQuantity(product.id,updatedQuantity);

    }
   const date = Timestamp.fromDate(new Date()); 
  this.orderService.addOrderInFirebase(this.user,this.cart,this.getTotal(),'pending',date);
  this.route.navigate(['/payment'])


  }
 

  getUser(){
    return this.user;
  }


  
}
import { Injectable } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { collection, addDoc, count } from "firebase/firestore"; 
import { Firestore } from '@angular/fire/firestore';
import { CartService } from '../cart/cart-service';
import { ProfileService } from '../profile/profile-service';


@Injectable({
  providedIn: 'root'
})
export class CheckoutService {


   
}

import { Injectable } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { collection, addDoc, setDoc } from "firebase/firestore"; 
import { Firestore } from '@angular/fire/firestore';
import {getDocs} from "firebase/firestore"
import { doc, deleteDoc } from "firebase/firestore";
import { getDoc } from 'firebase/firestore';

import {  updateDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  addressform=new FormGroup({
   fullName:new FormControl('',[Validators.required]),
   email:new FormControl('',[Validators.required,Validators.email]),
   address:new FormControl('',[Validators.required]),
   city:new FormControl('',[Validators.required]),
    phone:new FormControl('',[Validators.required]),
   postalCode:new FormControl('',[Validators.required,Validators.min(6)]),
  })


  constructor(private route:Router,private firestore:Firestore){}
  async addDataToFirebase(){
    const userId=localStorage.getItem('userId');
    console.log(userId);
    if(!userId){
     this.route.navigate(['/login']);
    }
    else{
        try {
         const docRef = await setDoc(doc(this.firestore, "users",userId), {
           fullName: this.addressform.get('fullName')?.value,
           email: this.addressform.get('email')?.value,
           address: this.addressform.get('address')?.value,
           city: this.addressform.get('city')?.value,
           phone: this.addressform.get('phone')?.value,
           postalCode: this.addressform.get('postalCode')?.value
            
           
         });
         console.log("Documen added ");
       } catch (e) {
         console.error("Error adding document: ", e);
       }
    }
  }

  async fetchUser() {
  const userId = localStorage.getItem('userId');

  if (!userId) {
    return null;
  }

  try {
    const docRef = doc(this.firestore, "users", userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const user = docSnap.data();
      console.log("User document:", user);
      return user; 
    } else {
      console.log("No such user document found!");
      return null;
    }
  } catch (error) {
    console.error("Error fetching user document:", error);
    return null;
  }
}

async updateData(){
  const userId = localStorage.getItem('userId');
  if(!userId){
    this.route.navigate(['/login']);
  }
  else{
    try{
      const docRef = doc(this.firestore, "users", userId);
      await updateDoc(docRef, {
        fullName: this.addressform.get('fullName')?.value,
        email: this.addressform.get('email')?.value,
        address: this.addressform.get('address')?.value,
        city: this.addressform.get('city')?.value,
        phone: this.addressform.get('phone')?.value,
        postalCode: this.addressform.get('postalCode')?.value
      });
      console.log("Document updated successfully!");
    }catch(e){
      console.error("Error updating document: ", e);
    }
  }
}



  
}

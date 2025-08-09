import { Injectable } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { collection, addDoc, setDoc } from "firebase/firestore"; 
import { Firestore } from '@angular/fire/firestore';
import {getDocs} from "firebase/firestore"
import { doc, deleteDoc } from "firebase/firestore";

import {  updateDoc } from '@angular/fire/firestore';


@Injectable({
  providedIn: 'root'
})
export class ProductService {
 productForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    quantity: new FormControl(null, [Validators.required, Validators.min(0)]),
    price: new FormControl(null, [Validators.required, Validators.min(0)]),
    image: new FormControl('', [Validators.required]),
    category:new FormControl('',[Validators.required]),
    description: new FormControl('', [Validators.required])
  });
  constructor(public firestore:Firestore){}


 async  addDataInFirebase(){
    try {
  const docRef = await addDoc(collection(this.firestore, "products"), {
  
     title: this.productForm.get('title')?.value,
      quantity: this.productForm.get('quantity')?.value,
     price: this.productForm.get('price')?.value,
     image: this.productForm.get('image')?.value,
     category:this.productForm.get('category')?.value,

    description: this.productForm.get('description')?.value
    
  });
  console.log("Document written with ID: ", docRef.id);
} catch (e) {
  console.error("Error adding document: ", e);
}
  }
   


   async fetchData(){
   let products :any[]=[];
    const querySnapshot = await getDocs(collection(this.firestore, "products"));
   querySnapshot.forEach((doc) => {
     
      products.push({
        id:doc.id,
        data:doc.data()
        
      });
    
});
return products

   }

   async deleteData(id:string){
  await deleteDoc(doc(this.firestore, "products",id));
  

}
updateData(id: string, data: any) {
  const productRef = doc(this.firestore, "products", id);
  return updateDoc(productRef, data);
}

updateQuantity(id: string, quantity: number) {
  const productRef = doc(this.firestore, "products", id);
  return updateDoc(productRef, { quantity: quantity });
}


}


import { Injectable } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { collection, addDoc } from "firebase/firestore"; 
import { Firestore } from '@angular/fire/firestore';
import {getDocs} from "firebase/firestore"
import { doc, deleteDoc } from "firebase/firestore";

import {  updateDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class CategoService{
  
  form= new FormGroup({
    categoryName:new FormControl('',[Validators.required]),
   
  })
  
  constructor(public firestore:Firestore){
    
  }


 async  addDataInFirebase(){
    try {
  const docRef = await addDoc(collection(this.firestore, "categories"), {
  
    categoryName: this.form.get('categoryName')?.value,
  
    
  });
  console.log("Document written with ID: ", docRef.id);
} catch (e) {
  console.error("Error adding document: ", e);
}
  }
   


   async fetchData(){
   let categories :any[]=[];
   
    const querySnapshot = await getDocs(collection(this.firestore, "categories"));
   querySnapshot.forEach((doc) => {
     
      categories.push({
        id:doc.id,
        data:doc.data()
        
      });
    
});
return categories

   }

   async deleteData(id:string){
  await deleteDoc(doc(this.firestore, "categories",id));
  

}
 updateData(id: string, data: any) {
    const userDocRef = doc(this.firestore, `categories/${id}`);
    return updateDoc(userDocRef, data);
  }


}


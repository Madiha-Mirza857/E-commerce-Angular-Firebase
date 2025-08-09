import { ChangeDetectorRef, Injectable } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { collection, addDoc, setDoc, Timestamp } from 'firebase/firestore';
import { Firestore } from '@angular/fire/firestore';
import { getDocs } from 'firebase/firestore';
import { doc, deleteDoc } from 'firebase/firestore';

import { updateDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private firestore: Firestore) {}

  async addOrderInFirebase(user:any,cart:any[],total:any,status:any,date:Timestamp) {
    try {
      const docRef = await addDoc(collection(this.firestore, 'orders'), 
    {
      user:user,
      products:cart,
      total:total,
      status:status,
      date:date
    });
      console.log('Document written with ID: ', docRef.id);
    } catch (e) {
      console.error('Error adding document: ', e);
    }
  }

  async fetchData() {
    let orders: any[] = [];
    const querySnapshot = await getDocs(collection(this.firestore, 'orders'));
    querySnapshot.forEach((doc) => {
      orders.push({
        id: doc.id,
        user: doc.data()['user'],
        products: doc.data()['products'],
        total: doc.data()['total'],
        status: doc.data()['status'],
        date:doc.data()['date']
      });
    });
    return orders;
  }
  updateStatus(id: string, status: string) {
  const orderRef = doc(this.firestore, "orders", id);
   console.log(orderRef);
  return updateDoc(orderRef, {status: status });
}

removeOrder(id: string) {
  const orderRef = doc(this.firestore, "orders", id);
  return deleteDoc(orderRef);

}}

import { inject, Injectable } from '@angular/core';
import { Auth, user } from '@angular/fire/auth';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {  signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword,createUserWithEmailAndPassword } from "firebase/auth";
import { Firestore } from '@angular/fire/firestore';
import { collection, doc, setDoc, addDoc, getDocs, getDoc } from "firebase/firestore"; 

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
  
  form=new FormGroup({
    email:new FormControl('',[Validators.email,Validators.required]),
    password:new FormControl('',[Validators.required,Validators.minLength(8)]),
  });

constructor(private route:Router,public firestore:Firestore){

}
 auth=inject(Auth);
authProvider = new GoogleAuthProvider();
errorMessage=""


signInwithGoogle(){
    signInWithPopup(this.auth, this.authProvider)
  .then(async (result) => {

    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential ? credential.accessToken : null;
  
    const user = result.user;
    const email=user.email;

       localStorage.setItem('userId', user.uid);  
       console.log("Stored User ID:", localStorage.getItem('userId'));
        
       await setDoc(doc(this.firestore, 'roles', user.uid), {
        email: email,
         role: 'user'
      });

      console.log('User:', user);
      
      console.log('Access Token:', token);
      this.route.navigate(['/dashboard']);
    
  }).catch((error) => {

    const errorCode = error.code;
    const errorMessage = error.message;
    const email = error.customData.email;

    const credential = GoogleAuthProvider.credentialFromError(error);

    console.log(errorCode,errorMessage,email,credential);
  });
    
  
   

  }

   async signIn(): Promise<boolean> {
  const email = this.form.get('email')?.value;
  const password = this.form.get('password')?.value;

  if (typeof email !== 'string' || typeof password !== 'string') {
    console.log('Email and password must be provided.');
    return false;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
    const user = userCredential.user;

    localStorage.setItem('userId', user.uid);
    console.log("Stored User ID:", localStorage.getItem('userId'));

    this.form.reset();
    this.errorMessage = '';
    return true; 
  } 
  catch (error: any) {
    const errorCode = error.code;
    let errorMessage = error.message;

    if (errorCode === 'auth/wrong-password') {
      errorMessage = 'The password is invalid or the user does not have a password.';
    } else if (errorCode === 'auth/user-not-found') {
      errorMessage = 'There is no user record corresponding to this identifier.';
    } else if (errorCode === 'auth/invalid-email') {
      errorMessage = 'The email or password is incorrect.';
    } else if (errorCode === 'auth/invalid-credential') {
      errorMessage = 'The supplied auth credential is invalid.';
    } else if (errorCode === 'auth/too-many-requests') {
      errorMessage = 'Access to this account has been temporarily disabled due to many failed login attempts.';
    }

    this.errorMessage = errorMessage;
    return false; 
  }
}

 createUserWithEmailAndPassword(){
    const email = this.form.get('email')?.value;
    const password = this.form.get('password')?.value;
    const role='user'
if(typeof email === 'string' && typeof password === 'string'){
  createUserWithEmailAndPassword(this.auth, email, password)
  .then(async (userCredential) => {
        const user = userCredential.user;
        
        await setDoc(doc(this.firestore, 'roles', user.uid), {
        email: email,
        role: role
      });
    alert('User created successfully');
    this.route.navigate(['/login']);
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
     console.log(errorCode,errorMessage);
    // ..
  });
}
   
  
}
 
getLoginInfo(): boolean {
  return !!localStorage.getItem('userId');
}

logout(){
  localStorage.removeItem('userId');
    
  }
}




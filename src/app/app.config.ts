import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "ecommerce-ac4ef", appId: "1:521548507705:web:97ae0dd912256d84ee7be8", storageBucket: "ecommerce-ac4ef.firebasestorage.app", apiKey: "AIzaSyCQwBrBIGCrP5f_4uLAzKVvA-O1lhmo33A", authDomain: "ecommerce-ac4ef.firebaseapp.com", messagingSenderId: "521548507705" })), provideAuth(() => getAuth()), provideFirestore(() => getFirestore())
  ]
};

import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { UserAuthService } from '../services/user-auth-service';
import { Router } from '@angular/router';
import { doc, Firestore, getDoc } from '@angular/fire/firestore';

export const adminAuthGuard: CanActivateFn = async (route, state) => {
  const userAuth = inject(UserAuthService);
  const router = inject(Router);
  const firestore = inject(Firestore);

  const userId = localStorage.getItem('userId');

  if (!userId) {
    router.navigate(['/admin']);
       console.log('hw');
    return false;
  }
  const docSnap = await getDoc(doc(firestore, 'roles', userId));

  if (!docSnap.exists()) {
    router.navigate(['/']);
      console.log('hah');
    return false;
  }

  const role = docSnap.data()['role'];

  if (role === 'admin') {
  console.log('admin');
    return true;
  
  } else {
    router.navigate(['/']);
       console.log('hahww');
    return false;
  }
};

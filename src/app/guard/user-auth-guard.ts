import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { UserAuthService } from '../services/user-auth-service';
import { Router } from '@angular/router';

export const userAuthGuard: CanActivateFn = (route, state) => {
const userAuth=inject(UserAuthService);
const router=inject(Router);
if(userAuth.getLoginInfo()==false){router.navigate(['/login']);}

  return true;
};

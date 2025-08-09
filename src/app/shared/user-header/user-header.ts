import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserAuthService } from '../../services/user-auth-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-user-header',
  imports: [RouterLink],
  templateUrl: './user-header.html',
  styleUrl: './user-header.css'
})
export class UserHeader {
  constructor(private userauth:UserAuthService,private route:Router){}
  buttonLabel = 'Login';
loginOrLogout() {
  if (this.userauth.getLoginInfo()) {
    this.userauth.logout();
    this.buttonLabel = 'Login';
  } else {
    this.route.navigate(['/login']);
   

   
  }
}
ngOnInit() {
  this.updateButtonLabel();
}
updateButtonLabel() {
  this.buttonLabel = this.userauth.getLoginInfo() ? 'Logout' : 'Login';
}

}

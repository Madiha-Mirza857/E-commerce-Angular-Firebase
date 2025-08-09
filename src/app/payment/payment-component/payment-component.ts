import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { UserHeader } from "../../shared/user-header/user-header";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment-component',
  imports: [NgIf, UserHeader,RouterLink],
  templateUrl: './payment-component.html',
  styleUrl: './payment-component.css'
})
export class PaymentComponent {
  isShow: boolean = false;

ngOnInit(){
  this.isShow = false
}
  showMessage(){
 this.isShow = true;
}
}

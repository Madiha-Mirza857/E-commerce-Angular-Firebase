import { Component } from '@angular/core';
import { CartService } from '../cart-service';
import { NgFor,NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../product/product-service';
import { Router } from '@angular/router';
import { UserHeader } from "../../shared/user-header/user-header";
@Component({
  selector: 'app-cart-component',
  imports: [NgFor, NgIf, FormsModule, UserHeader],
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.css'
})
export class CartComponent {
  cart:any[]=[];
 
 
 
 getTotal(){
  let total=0;
  for(let i=0;i<this.cart.length;i++){
    total+=this.cart[i].price*this.cart[i].quantity;
  }

  return total;
 }
  constructor(private route:Router,   private cartService:CartService,private productService:ProductService){

  }
  increaseQuantity(product: any) {
    this.cartService.increaseQuantity(product);
  }

  onQuantityInputChange(product:any){
    const total=product.quantity+product.stock;
    if(product.quantity<1){
      product.quantity=1;
      product.stock=total-product.quantity;

    }
    else if(product.quantity>total){
      product.quantity=total;
      product.stock=0;
    }
    else{
      product.stock=total-product.quantity; 
    }
    localStorage.setItem('cart',JSON.stringify(this.cart));
  }
  decreaseQuantity(product: any) {
    this.cartService.decreaseQuantity(product);
  }
  ngOnInit():void{

    this.cart=this.cartService.getCart();
    console.log(this.cart,'cart');
  }

   removeItem(id:string){
    this.cartService.deleteFromCart(id);
    this.cart=this.cartService.getCart();
  }
  clearCart(){
    this.cartService.clearCart();
  }
// placeOrder(){
//    for(let product of this.cart){
//    const updatedQuantity=product.stock-product.quantity;
//    this.productService.updateData(product.id,updatedQuantity);
//    }
// }
proceedToCheckout(){
  this.route.navigate(['/checkout']);

}
}

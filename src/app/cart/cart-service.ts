import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class CartService {
  cart: any[] = [];

  constructor() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
  }

 addToCart(product: any,selectedQuantity:number) {
  const isExist = this.cart.some(item => item.id === product.id);

  if (!isExist) {
    this.cart.push({
      id: product.id,
      image: product.image,
      description: product.description,
      title: product.title,
      price: product.price,
      quantity: selectedQuantity,  
      stock: product.quantity
    });

    localStorage.setItem('cart', JSON.stringify(this.cart));
    console.log(this.cart, 'cart');
  } else {
    console.log('Already exists?', isExist);
  }
}



  increaseQuantity(product: any) {
    if (product.quantity < product.stock) {
      product.quantity++;
      product.stock--;
      localStorage.setItem('cart', JSON.stringify(this.cart));
    }
  }

  decreaseQuantity(product: any) {
    if (product.quantity > 1) {
      product.quantity--;
      product.stock++;
      localStorage.setItem('cart', JSON.stringify(this.cart));
    }
  }

  deleteFromCart(id: string) {
    this.cart = this.cart.filter(product => product.id !== id);
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  clearCart() {
    this.cart = [];
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  getCart() {
    return this.cart;
  }
}

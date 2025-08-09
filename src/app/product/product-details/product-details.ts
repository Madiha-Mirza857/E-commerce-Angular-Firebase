import { Component } from '@angular/core';
import { ProductService } from '../product-service';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../cart/cart-service';
import { UserHeader } from "../../shared/user-header/user-header";

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, NgFor, NgIf, FormsModule, UserHeader],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {
  selectedQuantity: number = 1;
products :any[]=[];
id:any;
  constructor(private cartService:CartService,private productService:ProductService,private cd: ChangeDetectorRef,private route:ActivatedRoute){
  
  }




  showProducts: {
    id:string,
    title: string,
    price: number,
    description: string,
    image: string,
    quantity: number,
  
   

  } = {
    id:"",
    title: "",
    price: 0,
    description: "",
    image: "",
    quantity:0,
    
  
    
  }

  ngOnInit(){
    this.id=this.route.snapshot.paramMap.get('id');
     this.productService.fetchData().then(products => {
      console.log(products);
      this.products= products.map((product: any) => ({   
      id: product.id,
      title: product.data.title,
      price: product.data.price,
      quantity: product.data.quantity,
      image: product.data.image,
      category: product.data.category,
      description: product.data.description
      
      


    }));
    console.log('Fetched from Firebase:', products);

    this.products.forEach((product)=>{
     if(this.id===product.id){
      this.showProducts.quantity=product.quantity;
        this.showProducts.id=product.id;
        this.showProducts.title=product.title;
        this.showProducts.price=product.price;
        this.showProducts.description=product.description;
        this.showProducts.image=product.image;
        this.showProducts.quantity=product.quantity;
   
 

     }
     console.log(this.showProducts.quantity);
    })
 
    this.cd.detectChanges();
  
     })

    
  
  }
  addForCheckOut(){
  
  }
  addToCart() {
    this.cartService.addToCart(this.showProducts,this.selectedQuantity);
    alert('product added to cart successfully');
}


}

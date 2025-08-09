import { Component } from '@angular/core';
import { ProductService } from '../product-service';
import { ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminHeader } from '../../shared/admin-header/admin-header';

@Component({
  selector: 'app-product-list',
  imports: [NgIf, NgFor,RouterLink,AdminHeader],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
 products :any[]=[];
  constructor(private productService:ProductService,private cd: ChangeDetectorRef){
   
  }
  ngOnInit(){
     this.productService.fetchData().then(products => {
      this.products= products.map((product: any) => ({
    
      id: product.id,
      title: product.data.title,
      price: product.data.price,
      quantity: product.data.quantity,
      image: product.data.image,
      category: product.data.category,
      description: product.data.description


    }));
    console.log(this.products,"products");
    this.cd.detectChanges();
  
     })

    
  
  }
   DeleteData(id:string){
    console.log(id);
    alert('Are you sure you want to delete this product?');
    this.productService.deleteData(id);
    this.products=this.products.filter(product => product.id !== id);
    this.cd.detectChanges();
     }
}

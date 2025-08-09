import { Component } from '@angular/core';
import { ProductService } from '../product/product-service';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Footer } from '../shared/footer/footer';
import { UserHeader } from '../shared/user-header/user-header';

@Component({
  selector: 'app-dashboard',
  imports: [NgFor,RouterLink,FormsModule,NgIf,Footer,UserHeader],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
products :any[]=[]
filteredProducts:any[]=[];
 constructor(private productService:ProductService,private cd: ChangeDetectorRef){
   
  }

  categories:any[]=[]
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
    this.filteredProducts=[...this.products];
    this.categories = Array.from(new Set(this.products.map(p => p.category)));

   
    console.log(this.categories);
    this.cd.detectChanges();
  
     })


}


clicked(id:string){
  console.log(id);
}

category='';
onCategoryChanges(){
  if(!this.category){
    this.filteredProducts=[...this.products];
  }else{
    this.filteredProducts=this.products.filter(product => product.category===this.category);
  }

}

}
import { Component } from '@angular/core';
import { ProductService } from '../product-service';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { NgFor, NgIf } from '@angular/common';
import { CategoService } from '../../categories/catego-service';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdminHeader } from '../../shared/admin-header/admin-header';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule,NgIf,NgFor,AdminHeader],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm {

  productForm!:FormGroup;
  categories:any[]=[]
  constructor(private productService:ProductService,private categoryService:CategoService,private cd: ChangeDetectorRef,private route :ActivatedRoute){
    this.productForm=this .productService.productForm;
    console.log(this.productForm);

    
  }
  id:any;
  products:any[]=[];
  ngOnInit() {
      this.id = this.route.snapshot.paramMap.get('id');
   console.log(this.id);
   this.productService.fetchData().then(products => {
     this.products=products.map((product: any) => ({

       id: product.id,
       title: product.data.title,
       price: product.data.price,
       quantity: product.data.quantity,
       image: product.data.image,
       category: product.data.category,
       description: product.data.description
     }))

      this.products.forEach(product => {
     console.log(product);
     if(product.id==this.id){
     
       this.productForm.get('title')?.setValue(product.title);
       this.productForm.get('quantity')?.setValue(product.quantity);
       this.productForm.get('price')?.setValue(product.price);
       this.productForm.get('image')?.setValue(product.image);
       this.productForm.get('category')?.setValue(product.category);
       this.productForm.get('description')?.setValue(product.description);
     }
   })
   })
   
  
  this.categoryService.fetchData().then(categories => {
   this. categories= categories.map((category: any) => ({
    id: category.id,
    categoryName: category.data.categoryName
}));
console.log(this.categories);
    this.cd.detectChanges();
  });}

  addProductToFirebase(){
    this.productService.addDataInFirebase();
    alert('Product added successfully');
  }
 
  update(){
    this.productService.updateData(this.id!,this.productForm.value);
    alert('Product updated successfully');
  }

}


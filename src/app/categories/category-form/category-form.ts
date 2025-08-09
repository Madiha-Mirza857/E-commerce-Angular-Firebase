import { Component } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { UserAuthService } from '../../services/user-auth-service';
import { NgIf } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CategoService } from '../catego-service';
import { ActivatedRoute } from '@angular/router';
import { consumerMarkDirty } from '@angular/core/primitives/signals';
import { AdminHeader } from '../../shared/admin-header/admin-header';


@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [ NgIf,ReactiveFormsModule,AdminHeader],
  templateUrl: './category-form.html',
  styleUrls: ['./category-form.css']
})
export class CategoryForm {


categoryForm:FormGroup;
 categories:any[]=[];
 id:string|null='';
  constructor(private CategoService:CategoService,private route:ActivatedRoute,private categoryService:CategoService){
    this.categoryForm=this.CategoService.form;
  }

addDataToFirebase(){
  this.CategoService.addDataInFirebase();
  alert('Category added successfully');
  this.CategoService.form.reset();
}


ngOnInit(){
   this.id = this.route.snapshot.paramMap.get('id');
   console.log(this.id);
   this.categoryService.fetchData().then(category => {
   this.categories = category .map((category: any) => ({
    id: category.id,
   categoryName:category.data.categoryName
}));
     this.categories.forEach(category => {
      
      if(category.id==this.id){
        this.CategoService.form.get('categoryName')?.setValue(category.categoryName);
      }
    });


   });
}

updateDataToFirebase(){
 this.CategoService.updateData(this.id!,this.categoryForm.value);
alert("Data updated successfully");

}}

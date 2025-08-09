import { ChangeDetectorRef, Component } from '@angular/core';
import { CategoService } from '../catego-service';
import { NgFor, NgIf } from '@angular/common';

import { RouterLink } from '@angular/router';
import { AdminHeader } from '../../shared/admin-header/admin-header';


@Component({
  selector: 'app-categories-list',
  imports: [NgFor, NgIf,RouterLink,AdminHeader],
  templateUrl: './categories-list.html',
  styleUrl: './categories-list.css'
})
export class CategoriesList {
   categories:any[]=[];
   
   
  constructor(private categoryService:CategoService,private cd: ChangeDetectorRef){}
ngOnInit() {
  this.categoryService.fetchData().then(categories => {
   this. categories= categories.map((category: any) => ({
    id: category.id,
    categoryName: category.data.categoryName
}));
console.log(this.categories);
    this.cd.detectChanges();
  });
}

DeleteData(id:string){
  console.log(id);
alert('Are you sure you want to delete this category?');
this.categoryService.deleteData(id);
this.categories=this.categories.filter(category => category.id !== id);

}


}

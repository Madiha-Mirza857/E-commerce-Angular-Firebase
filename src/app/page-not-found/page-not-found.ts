import { Component } from '@angular/core';
import { UserHeader } from "../shared/user-header/user-header";

@Component({
  selector: 'app-page-not-found',
  imports: [UserHeader],
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css'
})
export class PageNotFound {

}

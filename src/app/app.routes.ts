import { Routes } from '@angular/router';
import { SigupFormComponent } from './sigup-form-component/sigup-form-component';
import { RegistrationComponent } from './registration-component/registration-component';
import { Dashboard } from './dashboard/dashboard';
import { AdminPanelComponent } from './admin-panel-component/admin-panel-component';
import { AdminDashboardComponent } from './admin-dashboard-component/admin-dashboard-component';
import { CategoryForm } from './categories/category-form/category-form';
import { PageNotFound } from './page-not-found/page-not-found';
import { CategoriesList } from './categories/categories-list/categories-list';
import { ProductForm } from './product/product-form/product-form';
import { ProductList } from './product/product-list/product-list';
import { ProductDetails } from './product/product-details/product-details';
import { Checkout } from './checkout/checkout';
import { PaymentComponent } from './payment/payment-component/payment-component';
import { CartComponent } from './cart/cart-component/cart-component';
import { ProfileComponent } from './profile/profile-component/profile-component';
import { OrdersList } from './orders/orders-list/orders-list';
import { About } from './About/about/about';
import { userAuthGuard } from './guard/user-auth-guard';
import { adminAuthGuard } from './guard/admin-auth-guard';

export const routes: Routes = [
  {path:'',redirectTo:'dashboard',pathMatch:'full'},
  { path: 'signup', component: SigupFormComponent },
  { path: 'login', component: RegistrationComponent },
  { path: 'dashboard', component: Dashboard },
  { path: 'admin', component: AdminPanelComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent,canActivate:[adminAuthGuard] },
  { path: 'category', component: CategoryForm ,canActivate:[adminAuthGuard]},
  { path: 'category/:id', component: CategoryForm,canActivate:[adminAuthGuard] },
  { path: 'getCategoryList', component: CategoriesList,canActivate:[adminAuthGuard] },
  { path: 'productForm', component: ProductForm,canActivate:[adminAuthGuard] },
  { path: 'productForm/:id', component: ProductForm,canActivate:[adminAuthGuard] },
  { path: 'getProductList', component: ProductList,canActivate:[adminAuthGuard] },
    {path:'productDetails',component:ProductDetails,canActivate:[adminAuthGuard]},
  {path:'productDetails/:id',component:ProductDetails,canActivate:[adminAuthGuard]},
  {path:'checkout',component:Checkout,canActivate: [userAuthGuard]},
  {path:'payment',component:PaymentComponent,canActivate: [userAuthGuard]},
   {path:'cart',component:CartComponent,canActivate: [userAuthGuard]},
   {path:'profile',component:ProfileComponent,canActivate: [userAuthGuard]},
   {path:'orderList',component:OrdersList,canActivate:[adminAuthGuard]},
   {path:'about',component:About},
  { path: '**', component: PageNotFound },
];

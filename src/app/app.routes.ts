import { Routes } from '@angular/router';
import { BlankLayoutComponent } from './layouts/blank-layout/blank-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { authGuard } from './core/guards/auth.guard';
import { logedGuard } from './core/guards/loged.guard';

export const routes: Routes = [
  {
    path: '',
    component: BlankLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { 
        path: 'home', 
        loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent),
        title: 'Home' 
      },
      { 
        path: 'products', 
        loadComponent: () => import('./components/product/product.component').then(m => m.ProductComponent),
        title: 'Products' 
      },
      { 
        path: 'cart', 
        loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent),
        title: 'Cart' 
      },
      { 
        path: 'categories', 
        loadComponent: () => import('./components/categories/categories.component').then(m => m.CategoriesComponent),
        title: 'Categories' 
      },
      { 
        path: 'brands', 
        loadComponent: () => import('./components/brands/brands.component').then(m => m.BrandsComponent),
        title: 'Brands' 
      },
      { 
        path: 'detials/:id', 
        loadComponent: () => import('./components/detials/detials.component').then(m => m.DetialsComponent),
        title: 'Details' 
      },
      { 
        path: 'allorders', 
        loadComponent: () => import('./components/allolders/allolders.component').then(m => m.AlloldersComponent),
        title: 'All Orders' 
      },
      { 
        path: 'orders/:id', 
        loadComponent: () => import('./components/orders/orders.component').then(m => m.OrdersComponent),
        title: 'Orders' 
      }
    ]
  },
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [logedGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { 
        path: 'login', 
        loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent),
        title: 'Login' 
      },
      { 
        path: 'register', 
        loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent),
        title: 'Register' 
      },
      { 
        path: 'forget', 
        loadComponent: () => import('./components/forget-password/forget-password.component').then(m => m.ForgetPasswordComponent),
        title: 'Forget Password' 
      }
    ]
  },
  { 
    path: '**', 
    component: NotfoundComponent, 
    title: 'Not Found' 
  }
];

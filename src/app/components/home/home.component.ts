import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { IProducts } from '../../core/interfaces/iproducts';
import { Subscription } from 'rxjs';
import { CatgoriesService } from '../../core/services/catgories.service';
import { Icategory } from '../../core/interfaces/icategory';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { RouterLink } from '@angular/router';
import { TermtextPipe } from '../../core/pipes/termtext.pipe';
import { SalePipe } from '../../core/pipes/sale.pipe';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../../core/pipes/search.pipe';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CarouselModule,RouterLink,TermtextPipe,SalePipe,FormsModule,SearchPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit,OnDestroy {
private readonly _ProductsService=inject(ProductsService);
private readonly _CatgoriesService=inject(CatgoriesService)
private readonly _CartService=inject(CartService)
private readonly _ToastrService=inject(ToastrService)
private readonly _NgxSpinnerService=inject(NgxSpinnerService)
ProductList:IProducts[]=[]
categoriesList:Icategory[]=[]
getAllproductSub!:Subscription
 
text:string="";

customOptionsCatagory: OwlOptions = {
  loop: true,
  mouseDrag: true,
  touchDrag: true,
  rtl:true,
  pullDrag: false,
  dots: false,
  autoplay:true,
  navSpeed: 700,
  autoplayTimeout:3000,
  autoplayHoverPause:true,
  navText: ['prev', 'next'],
  responsive: {
    0: {
      items: 1
    },
    400: {
      items: 2
    },
    740: {
      items: 3
    },
    940: {
      items: 6
    }
  },
  nav: true
}
customOptionsMain: OwlOptions = {
  loop: true,
  mouseDrag: true,
  touchDrag: true,
  pullDrag: false,
  rtl:true,
  dots: false,
  autoplay:true,
  navSpeed: 700,
  autoplayTimeout:3000,
  autoplayHoverPause:true,
  navText: ['', ''],
  items:1,
  nav: true
}


ngOnInit(): void {

  this._NgxSpinnerService.show('loading-1')

this._CatgoriesService.getAllCategories().subscribe({
  next:(res)=>{
    console.log(res.data)
    this.categoriesList=res.data;
    this._NgxSpinnerService.hide('loading-1')
  }
})
  this.getAllproductSub=  this._ProductsService.getAllProducts().subscribe({
    next:(res)=>{
      console.log(res.data)
      this.ProductList=res.data
    },
    error:(err)=>{
      console.log(err)
    }
  })
}
ngOnDestroy(): void {
  this.getAllproductSub?.unsubscribe();
}

addCart(id:string):void{
  this._CartService.addProductToCart(id).subscribe({
    next:(res)=>{
 console.log(res);
 this._ToastrService.success(res.message,'FreshCart')
this._CartService.cartNumber.next(res.numOfCartItems)
    }
  })
}
}

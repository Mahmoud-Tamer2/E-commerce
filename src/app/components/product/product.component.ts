import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { IProducts } from '../../core/interfaces/iproducts';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SearchPipe } from '../../core/pipes/search.pipe';
import { SalePipe } from '../../core/pipes/sale.pipe';
import { TermtextPipe } from '../../core/pipes/termtext.pipe';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [FormsModule,RouterLink,SearchPipe,SalePipe,TermtextPipe],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent implements OnInit,OnDestroy {


  private readonly _ProductsService=inject(ProductsService);

  private readonly _CartService=inject(CartService)
  private readonly _ToastrService=inject(ToastrService)
  private readonly _NgxSpinnerService=inject(NgxSpinnerService)
  ProductList:IProducts[]=[]

  getAllproductSub!:Subscription
   
  text:string="";
  

  
  ngOnInit(): void {
  
    // this._NgxSpinnerService.show('loading-1')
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

import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { Icart } from '../../core/interfaces/icart';
import { CurrencyPipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe,RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit{
 private readonly _CartService=inject(CartService)
 private readonly _ToastrService=inject(ToastrService)
 cartDetials:Icart={} as Icart 

  ngOnInit(): void {
   this._CartService.getProductCart().subscribe({
    next:(res)=>{
      console.log(res.data);
      this.cartDetials=res.data
    },
    error:(err)=>{
      console.log(err)
    }
   }) 
  }
  removeItem(id:string):void{
    this._CartService.deleteSpecicCartItem(id).subscribe({
      next:(res)=>{
        console.log(res)
        this.cartDetials=res.data;
        this._CartService.cartNumber.next(res.numOfCartItems)
      }
    })
  }
  updateCount(id:string,count:number):void{
    if(count>0){
      this._CartService.updateProductQuant(id,count).subscribe({
        next:(res)=>{
          console.log(res)
          this.cartDetials=res.data
        }
            })
    }
    else{
      this.removeItem(id) 
    }
  }
  clearItems():void{
    this._CartService.clearCart().subscribe({
      next:(res)=>{
        console.log(res)
        if(res.message == 'success'){
          this.cartDetials= {} as Icart
          this._CartService.cartNumber.next(0)
        }
      }
    })
  }
}

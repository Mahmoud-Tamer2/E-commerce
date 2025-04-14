import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { TranslateModule, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MytranslatService } from '../../core/services/mytranslat.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-nav-blank',
  standalone: true,
  imports: [RouterLink,RouterLinkActive,TranslateModule],
  templateUrl: './nav-blank.component.html',
  styleUrl: './nav-blank.component.scss'
})
export class NavBlankComponent implements OnInit {
 readonly _AuthService=inject(AuthService)
 private  readonly _MytranslatService=inject(MytranslatService)
   readonly _TranslateService=inject(TranslateService)
   private readonly _CartService=inject(CartService)
 countNumber:number=0
ngOnInit(): void {

this._CartService.getProductCart().subscribe({
  next:(res)=>{
    console.log('cart-items',res)
    this._CartService.cartNumber.next(res.numOfCartItems)
  }
})

 this._CartService.cartNumber.subscribe({
  next:(data)=>{
    console.log(data)
    this.countNumber=data
  }
 })
  console.log(this._CartService.cartNumber)
}

 change(lang:string):void{
   this._MytranslatService.changeLang(lang)
 }
}

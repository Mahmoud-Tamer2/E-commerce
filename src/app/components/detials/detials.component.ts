import { Component, Inject, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { Subscription } from 'rxjs';
import { IProducts } from '../../core/interfaces/iproducts';
import { runInThisContext } from 'vm';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CarouselService } from 'ngx-owl-carousel-o/lib/services/carousel.service';

@Component({
  selector: 'app-detials',
  standalone: true,
  imports: [CarouselModule],
  templateUrl: './detials.component.html',
  styleUrl: './detials.component.scss'
})
export class DetialsComponent implements OnInit {
private readonly _ActivatedRoute=inject(ActivatedRoute)
private readonly _ProductsService=inject(ProductsService)
private readonly _CartService=inject(CartService)
private  readonly _ToastrService=inject(ToastrService)
deatialsProduct:IProducts | null= null
details!:Subscription



customOptionsMaind: OwlOptions={
  loop: true,       // تشغيل التكرار اللانهائي
  margin: 10,       // تحديد المسافة بين الصور
  // nav: true,        // إظهار أزرار التنقل
  dots: true,       // إظهار النقاط السفلية للتنقل بين الصور
  autoWidth: true, // تعطيل العرض التلقائي
  items: 1,         // عرض صورة واحدة فقط في كل مرة
  autoplay: true,   // تشغيل التمرير التلقائي
  autoplayTimeout: 3000, // تغيير الصورة كل 3 ثوانٍ
  responsive: {
    0: { items: 1 },   
    600: { items: 1 }, 
    1000: { items: 1 }

  }
}


  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next:(p)=>{
       let product= p.get('id');
       this._ProductsService.getSpecificProducts(product).subscribe({
        next:(res)=>{
    console.log(res.data);
    // this.deatialsProduct=res.data;
    this.deatialsProduct=res.data;  
        },
        error:(err)=>{
          console.log(err);
        }
       })
      }
    })
  }

  addtoCart(id:string):void{
      this._CartService.addProductToCart(id).subscribe({
        next:(res)=>{
     console.log(res);
     this._ToastrService.success(res.message,'FreshCart')
    this._CartService.cartNumber.next(res.numOfCartItems)
        }
      })
    }
  }


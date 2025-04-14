import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
 
  price:WritableSignal<number>=signal(20)
  quantity:WritableSignal<number>=signal(10)
  totalPrice:Signal<number>=computed(()=> this.price() * this.quantity() )

  changeprice():void{
    this.price.set(30);
    console.log(this.price())
  }


  counter:WritableSignal<number>=signal(0);
  username:WritableSignal<string>=signal('Mahmoud')

  changeName():void{
    this.username.set('Ali')
  }
  changeCounter():void{
    this.counter.update((value)=> value +1);
  }


}

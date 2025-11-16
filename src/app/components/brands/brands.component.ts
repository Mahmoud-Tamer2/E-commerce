import {
  Component,
  computed,
  inject,
  OnInit,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { BrandsService } from '../../core/services/brands.service';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss',
})
export class BrandsComponent implements OnInit {
  private brandServices = inject(BrandsService);
  brands: any = [];
  loading: boolean = false;

  ngOnInit(): void {
    this.getBrands();
  }
  getBrands() {
    this.loading = true;
    this.brandServices.getBrands().subscribe((res: any) => {
      // console.log(res);
      this.brands = res.data;
      this.loading = false;
    });
  }
}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(arryOfobj:any[], klma:string): any[] {
    return arryOfobj.filter((item)=> item.title.toLowerCase().includes(klma.toLocaleLowerCase()));
  }

}

import { Pipe, PipeTransform } from '@angular/core';
import { retry } from 'rxjs';

@Pipe({
  name: 'filterPipe'
})
export class FilterPipePipe implements PipeTransform {

  transform(items:any[],searchText:string): any[] {
   
    if(!items || !searchText)
    {
      return items;
    }
    return items.filter( (item:any)=>
      item.name.toLowerCase().includes(searchText.toLowerCase())|| item.email.toLowerCase().includes(searchText.toLowerCase())
    );
  }

}

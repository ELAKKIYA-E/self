import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, toArray } from 'rxjs';
import { NetworkServiceService } from 'src/app/services/network-service.service';

@Component({
  selector: 'app-view-all-component',
  templateUrl: './view-all-component.component.html',
  styleUrls: ['./view-all-component.component.css']
})
export class ViewAllComponentComponent {
  data$:Observable<any[]>=of([]);
  final$:Observable<any[]>=of([]);
  searchText:string='';
  list:any[]=[];
  idValue!:string ;
  constructor(private ss:NetworkServiceService,private ac:ActivatedRoute,private route:Router)
  {
    this.idValue=this.ac.snapshot.paramMap.get('id')|| '';
    if(this.idValue)
    {
      this.delete();
    }

    this.getData();
  }
  getData()
  {
    this.data$=this.ss.getAll();
    // this is for storing data in the local Storage
    this.final$=this.data$;
    let insurance;
    this.final$.pipe(toArray());
   this.final$.subscribe((data)=>{
    //this list to traverse the list based on serach filter.
    this.list=data;
        insurance=data;
        console.log(insurance);
    let jsonFormat=JSON.stringify(insurance);
    localStorage.setItem('personArray',jsonFormat);
   });
  }
  delete()
  {
    this.ss.deleteById(this.idValue).subscribe(()=>
      {
        alert("deleted successfully");
        this.route.navigate(['/viewAll']);
      });
  }



}

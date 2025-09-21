import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Person } from 'src/app/models/person';
import { NetworkServiceService } from 'src/app/services/network-service.service';

@Component({
  selector: 'app-view-by-id-component',
  templateUrl: './view-by-id-component.component.html',
  styleUrls: ['./view-by-id-component.component.css']
})
export class ViewByIdComponentComponent {
  id!:any;
  person!:Person;
  
constructor(private route:Router,private ss:NetworkServiceService,private ac:ActivatedRoute)
{
  this.id=this.ac.snapshot.paramMap.get('id');
  if(this.id)
  {
  this.ss.getById(this.id).subscribe((data)=>
    {
      this.person=data;
    });

  }
}

}

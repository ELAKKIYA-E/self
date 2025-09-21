import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root'
})
export class NetworkServiceService {
 apiUrl="https://ec2-65-2-171-128.projects.wecreateproblems.com/proxy/9000/person";
  constructor(private httpCall:HttpClient) { }
  addPerson(person:Person):Observable<any>
  {
   return this.httpCall.post(this.apiUrl,person); 
  }
  updatePerson(id:any,person:Person):Observable<any>
  {
  return this.httpCall.put(this.apiUrl+"/"+id,person);
  }
  getById(id:any):Observable<any>
  {
    return this.httpCall.get(this.apiUrl+"/"+id);
  }
getAll():Observable<any>
{
  return this.httpCall.get(this.apiUrl);
}
deleteById(id:any):Observable<any>
{
  return this.httpCall.delete(this.apiUrl+"/"+id);
}


}

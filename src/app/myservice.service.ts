import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Emp_WebAPiTAb{
  Id:number;
  Name:string;
  Age:number;
  Mark:number;
}
const endpoint='http://localhost:64270/api/API/';

@Injectable({
  providedIn: 'root'
})
export class MyserviceService {

  constructor(private http:HttpClient) { }

  insert_WebAPiTAb(students:any):Observable<any>{
    return this.http.post(endpoint+'insertwebapi',students);
  }
  getAllWebApiTabs():Observable<any>{
    return this.http.get<Emp_WebAPiTAb>(endpoint+'getwebapitab');
  }
   getAllWebApiTabWithId(id:Number):Observable<any>{
    return this.http.get<Emp_WebAPiTAb>(endpoint+'getwebaptabwithId/'+id);
  }
  deleteWebApiTab(id:Number):Observable<any>{
    return this.http.delete<Emp_WebAPiTAb>(endpoint+'deletewebapitab/'+id);
  }
  updateWebApiTab(id:Number,student:Emp_WebAPiTAb):Observable<any>{
    return this.http.put<Emp_WebAPiTAb>(endpoint+'putwebapitab/'+id,student);
  }
}

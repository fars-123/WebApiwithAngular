import { Component } from '@angular/core';
import { MyserviceService,Emp_WebAPiTAb } from '../myservice.service';
import { FormsModule } from '@angular/forms';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-display-details',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './display-details.component.html',
  styleUrl: './display-details.component.css'
})
export class DisplayDetailsComponent {
student:Emp_WebAPiTAb | undefined;
id:number=0;
constructor(public rest:MyserviceService,private route:ActivatedRoute,private router:Router){}
  ngOnInit():void{
 var paramId=this.route.snapshot.paramMap.get("id");//id get from query string
 if(paramId!=null&&paramId!=undefined){
  this.id=+paramId;
 }
 this.rest.getAllWebApiTabWithId(this.id).subscribe(
  (data:Emp_WebAPiTAb)=>this.student={...data}
 );
  }
}

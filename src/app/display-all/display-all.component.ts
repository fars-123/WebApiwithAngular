import { Component } from '@angular/core';
import { MyserviceService,Emp_WebAPiTAb } from '../myservice.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-display-all',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './display-all.component.html',
  styleUrl: './display-all.component.css'
})
export class DisplayAllComponent {

  Getdata:Emp_WebAPiTAb[]=[];
  constructor(public details:MyserviceService,private router:Router){}
  ngOnInit():void{
    this.GetAllDetails();
  }
  GetAllDetails():void{
    this.details.getAllWebApiTabs().subscribe((resp:any)=>{
      this.Getdata=resp;
    });
  }
  delete(id:number):void{
    this.details.deleteWebApiTab(id).subscribe(()=>{
      this.GetAllDetails();
    }, (err)=>{
      console.log(err);
    });
  }

}

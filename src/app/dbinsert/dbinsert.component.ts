import { Component,Input,input } from '@angular/core';
import { MyserviceService } from '../myservice.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-dbinsert',
  imports: [FormsModule],
  templateUrl: './dbinsert.component.html',
  styleUrl: './dbinsert.component.css'
})
export class DBInsertComponent {
@Input() studentData={Name:'',Age:0,mark:0  };
constructor(private rest:MyserviceService,private router:Router){}
ngOnInit():void{} 
addstudentdata():void{
  this.rest.insert_WebAPiTAb(this.studentData).subscribe((result)=>{
    this.router.navigate(['/AllDetails']);
  },(err)=>{
    console.log(err);
  });
     
 }
}

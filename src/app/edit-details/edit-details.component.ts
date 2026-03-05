import { Component,Input } from '@angular/core';
import { MyserviceService,Emp_WebAPiTAb } from '../myservice.service';
import { FormsModule } from '@angular/forms';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-edit-details',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './edit-details.component.html',
  styleUrl: './edit-details.component.css'
})
export class EditDetailsComponent {
@Input() studentData:any ={name:'',age:0,mark:0  };
id:number=0;
constructor(public rest:MyserviceService, private route:ActivatedRoute,private router:Router){}

// ngOnInit(): void {
//   this.route.paramMap.subscribe(params => {
//     const paramId = params.get("id");

//     if (paramId) {
//       this.id = +paramId;

//       this.rest.getAllWebApiTabWithId(this.id)
//         .subscribe((data: Emp_WebAPiTAb) => {
//           this.studentData = data;
//         });
//     }
//   });
// }

ngOnInit():void{
let paramId=this.route.snapshot.paramMap.get("id");//id get _from query string
 if(paramId!=null&&paramId!=undefined){
  this.id=+paramId;
 }
 this.rest.getAllWebApiTabWithId(this.id).subscribe((data:{})=>{
  this.studentData = data;
});
}
updateProduct():void{
  this.rest.updateWebApiTab(this.id,this.studentData).subscribe((result)=>{
    this.router.navigate(['/AllDetails']);
  }, (err)=>{
    console.log(err);
  });
}
}


import { Routes } from '@angular/router';
import { DBInsertComponent } from './dbinsert/dbinsert.component';
import { DisplayAllComponent } from './display-all/display-all.component';
import { DisplayDetailsComponent } from './display-details/display-details.component';
import { EditDetailsComponent } from './edit-details/edit-details.component';
export const routes: Routes = [
     {path:'',component:DisplayAllComponent},  
    {path:'ins',component:DBInsertComponent},
    {path:'AllDetails',component:DisplayAllComponent},

    {path:'details/:id',component:DisplayDetailsComponent},
    {path:'editdetails/:id',component:EditDetailsComponent}


];

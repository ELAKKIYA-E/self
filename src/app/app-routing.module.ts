import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddComponentComponent } from './component/add-component/add-component.component';
import { ViewByIdComponentComponent } from './component/view-by-id-component/view-by-id-component.component';
import { ViewAllComponentComponent } from './component/view-all-component/view-all-component.component';

const routes: Routes = [
  {path:'add',component:AddComponentComponent},
  {path:'viewById/:id',component:ViewByIdComponentComponent},
  {path:'viewAll',component:ViewAllComponentComponent},
  {path:'add/:id',component:AddComponentComponent},
  {path:'viewAll/:id',component:ViewAllComponentComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

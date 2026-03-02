import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListComponent } from './list/list.component';
import { AddComponent } from './add/add.component';
import { DetailsComponent } from './details/details.component';
import { UpdateComponent } from './update/update.component';

const routes: Routes = [
  {path:'', redirectTo:'home',pathMatch: 'full'}, 
  {path:'home',component:HomeComponent},
  {path:'listRes',component:ListComponent},
  {path:'addRes',component:AddComponent},
  {path:'detailsRes/:id',component:DetailsComponent},
  {path:'updateRes/:id',component:UpdateComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

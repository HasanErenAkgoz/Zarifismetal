import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Showroom } from './showroom/showroom';

const routes: Routes = [
  { path: '', component: Showroom }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ShowroomRoutingModule { }

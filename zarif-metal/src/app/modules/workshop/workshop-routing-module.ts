import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Workshop } from './workshop/workshop';

const routes: Routes = [
  { path: '', component: Workshop }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkshopRoutingModule { }

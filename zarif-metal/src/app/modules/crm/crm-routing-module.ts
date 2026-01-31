import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Crm } from './crm/crm';

const routes: Routes = [
  { path: '', component: Crm }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CrmRoutingModule { }

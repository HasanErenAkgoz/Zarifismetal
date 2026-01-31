import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Quote } from './quote/quote';

const routes: Routes = [
  { path: '', component: Quote }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuoteRoutingModule { }

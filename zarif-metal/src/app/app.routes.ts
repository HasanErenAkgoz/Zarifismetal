import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'workshop',
    loadChildren: () => import('./modules/workshop/workshop-module').then(m => m.WorkshopModule)
  },
  {
    path: 'inventory',
    loadChildren: () => import('./modules/inventory/inventory-module').then(m => m.InventoryModule)
  },
  {
    path: 'crm',
    loadChildren: () => import('./modules/crm/crm-module').then(m => m.CrmModule)
  },
  {
    path: 'quote',
    loadChildren: () => import('./modules/quote/quote-module').then(m => m.QuoteModule)
  },
  {
    path: 'admin',
    loadChildren: () => import('./modules/admin/admin-module').then(m => m.AdminModule)
  },
  {
    path: 'showroom',
    loadChildren: () => import('./modules/showroom/showroom-module').then(m => m.ShowroomModule)
  },
  {
    path: '',
    redirectTo: '/showroom',
    pathMatch: 'full'
  }
];

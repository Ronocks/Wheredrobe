import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    // Old address for Tab 4, kept so existing links still work.
    path: 'tab4',
    redirectTo: '/tabs/tab4',
    pathMatch: 'full',
  },
];

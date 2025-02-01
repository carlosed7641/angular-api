import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'characters',
    loadChildren: () =>  import('./characters/characters.routes').then(m => m.charactersRoutes)
  },
  {
    path: '**',
    redirectTo: 'characters'
  }
];

import { Routes } from '@angular/router';
import { AllCharactersPage } from './pages/all-characters/all-characters.component';
import { ByTypePage } from './pages/by-type/by-type.component';
import { LayoutComponent } from './layout/layout.component';
import { ByIdPage } from './pages/by-id/by-id.component';

export const charactersRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'all',
        title: "All Characters",
        component: AllCharactersPage
      },
      {
        path: 'by-gender',
        title: "Characters By Gender",
        component: ByTypePage
      },
      {
        path: 'by-status',
        title: "Characters By Status",
        component: ByTypePage
      },
      {
        path: ':id',
        title: 'Character |',
        component: ByIdPage
      },
      {
        path: '**',
        redirectTo: 'all',
      }
    ],
  }
];

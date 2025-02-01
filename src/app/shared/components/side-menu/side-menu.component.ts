import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { charactersRoutes } from '../../../characters/characters.routes';

interface MenuItems {
  title: string
  path: string
}

@Component({
  selector: 'app-side-menu',
  imports: [RouterModule],
  templateUrl: './side-menu.component.html',
  styles: `.active { @apply bg-blue-700; }`
})
export class SideMenuComponent {

   menuItems = charactersRoutes.map(route => route.children ?? [])
    .flat()
    .filter(route => route && route.path)
    .filter(route => !route.path?.includes(':') && !route.path?.includes('*'))
}

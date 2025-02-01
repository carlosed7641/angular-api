import { Component } from '@angular/core';
import { SideMenuComponent } from '../../shared/components/side-menu/side-menu.component';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [SideMenuComponent, RouterOutlet],
  templateUrl: './layout.component.html',
  styles: ``
})
export class LayoutComponent {

}

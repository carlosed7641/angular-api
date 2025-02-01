import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'type-tabs',
  imports: [CommonModule],
  templateUrl: './type-tabs.component.html',
  styles: `
    .tab {
      @apply p-2 bg-blue-600 text-white min-w-24 text-center rounded-md cursor-pointer hover:bg-white hover:text-blue-600
      hover:border hover:border-blue-600;
    }

    .selected-tab {
      @apply bg-white text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white;
    }
  `
})
export class TypeTabsComponent {

  types = input.required<string[]>()
  currentType = input<string>()
  typeChange = output<string>()

  onSelectType(type: string) {
    this.typeChange.emit(type)
  }
}

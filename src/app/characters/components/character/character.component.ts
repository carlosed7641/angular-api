import { Component, input } from '@angular/core';
import { Character } from '../../interfaces/character.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'character',
  imports: [CommonModule],
  templateUrl: './character.component.html',
  styles: ``
})
export class CharacterComponent {

  character = input.required<Character>()
}

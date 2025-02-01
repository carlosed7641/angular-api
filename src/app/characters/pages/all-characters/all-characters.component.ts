import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Character } from '../../interfaces/character.interface';
import { PageInfoCharacterComponent } from '../../components/page-info-character/page-info-character.component';
import { GridCharactersComponent } from '../../components/grid-characters/grid-characters.component';

@Component({
  imports: [CommonModule, PageInfoCharacterComponent, GridCharactersComponent],
  templateUrl: './all-characters.component.html',
  styles: ``
})
export class AllCharactersPage implements OnInit  {

  private apiService = inject(ApiService)
  public characters: Character[] = []
  public pageNumber = 1
  public pages = signal<number>(1)
  public total = signal<number>(1)


  ngOnInit() {
    this.apiService.getAllCharacters(this.pageNumber)
      .subscribe(({ results, info }) => {
        this.characters = results
        this.total.set(info.count)
        this.pages.set(info.pages)
      }
    )
  }
}

import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Character, Gender, Status, ValidTypes } from '../../interfaces/character.interface';
import { PageInfoCharacterComponent } from '../../components/page-info-character/page-info-character.component';
import { GridCharactersComponent } from '../../components/grid-characters/grid-characters.component';
import { TypeTabsComponent } from '../../components/type-tabs/type-tabs.component';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';

@Component({
  imports: [CommonModule, PageInfoCharacterComponent, GridCharactersComponent, TypeTabsComponent],
  templateUrl: './by-type.component.html'
})
export class ByTypePage implements OnInit {

  // Dependecies
  private apiService = inject(ApiService)
  private activedRoute = inject(ActivatedRoute)
  private route = inject(Router)
  // Attributes
  public characters: Character[] = []
  public pageNumber = 1
  public pages = signal<number>(1)
  public total = signal<number>(1)
  public type: ValidTypes = ValidTypes.gender
  public selectedTypeValue!: Gender | Status
  public typeValues!: Gender[] | Status[]

  ngOnInit() {

    this.activedRoute.url.pipe(map(r => r[0])).
      subscribe(
        ({ path }) => {

          const formatedPath = path.split('-')[1].toLocaleLowerCase()
          const validTypes = Object.values(ValidTypes) as string[]

          if (validTypes.includes(formatedPath)) {

            this.type = formatedPath as ValidTypes // status || alive

            const enumMap: Record<ValidTypes, typeof Gender | typeof Status> = {
              [ValidTypes.gender]: Gender,
              [ValidTypes.status]: Status
            } // { gender: { male: 'male', female: 'female'}, {...}}

            const selectedEnum = enumMap[this.type] // { male: 'male', female: 'female'}
            this.typeValues = Object.values(selectedEnum) // ['male'. 'female']
            this.selectedTypeValue = localStorage.getItem(`${this.type}`) as Gender | Status ?? this.typeValues[0]

            this.getCharactersByType()
            return

          }

          this.route.navigate(['/'])
        }
      )
  }

  getCharactersByType() {
    this.apiService.getCharactersByType(this.type, this.selectedTypeValue, this.pageNumber)
      .subscribe(({ results, info }) => {
        this.characters = results
        this.total.set(info.count)
        this.pages.set(info.pages)
      })
  }

  onSelectTab(value: string) {
    if (value === this.selectedTypeValue) return
    this.selectedTypeValue = value as Gender | Status
    this.pageNumber = 1
    localStorage.setItem(`${this.type}`, this.selectedTypeValue)
    this.getCharactersByType()
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Character } from '../../interfaces/character.interface';
import { CommonModule } from '@angular/common';
import { catchError, of } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { CharacterStatusDirective } from '../../directives/character-status.directive';

@Component({
  selector: 'app-by-id',
  imports: [CommonModule, CharacterStatusDirective],
  templateUrl: './by-id.component.html',
  styles: ``
})
export class ByIdPage implements OnInit {

    private activatedRoute = inject(ActivatedRoute)
    private apiService = inject(ApiService)
    private router =  inject(Router)
    private titleService = inject(Title)
    public character!: Character

    ngOnInit(): void {
      this.activatedRoute.paramMap.subscribe(params => {
        const id = params.get('id')!

        if(!id) {
          this.router.navigate(['/'])
          return
        }
        this.apiService.getCharacterById(id)
          .pipe(
            catchError(()=> {
               this.router.navigate(['/'], { replaceUrl: true })
              return of()
            })
          )
          .subscribe(charachter => {
            this.character = charachter
            this.titleService.setTitle(`Character | ${this.character.name}`)
          })
      })
    }
}

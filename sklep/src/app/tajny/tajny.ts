import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tajny',
  styleUrl: './tajny.css',
  templateUrl: './tajny.html',
})
export class Tajny implements OnInit, OnDestroy {
  numerZdajacego: string = '0000';

  ngOnInit(): void {
    console.log('Tajny - komponent aktywny');
  }

  ngOnDestroy(): void {
    console.log('Tajny - komponent usunięty');
  }
}

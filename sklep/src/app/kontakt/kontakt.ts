import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-kontakt',
  styleUrl: './kontakt.css',
  templateUrl: './kontakt.html',
})
export class Kontakt implements OnInit, OnDestroy {
  ngOnInit(): void {
    console.log('Kontakt - komponent aktywny');
  }

  ngOnDestroy(): void {
    console.log('Kontakt - komponent usunięty');
  }
}

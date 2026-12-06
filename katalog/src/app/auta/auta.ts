import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-auta',
  styleUrl: './auta.css',
  templateUrl: './auta.html',
})
export class Auta implements OnInit, OnDestroy {
  ngOnInit(): void {
    console.log('Auta - komponent aktywny');
  }

  ngOnDestroy(): void {
    console.log('Auta - komponent usunięty');
  }
}

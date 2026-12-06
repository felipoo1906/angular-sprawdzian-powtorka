import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-grzyby',
  styleUrl: './grzyby.css',
  templateUrl: './grzyby.html',
})
export class Grzyby implements OnInit, OnDestroy {
  ngOnInit(): void {
    console.log('Grzyby - komponent aktywny');
  }

  ngOnDestroy(): void {
    console.log('Grzyby - komponent usunięty');
  }
}

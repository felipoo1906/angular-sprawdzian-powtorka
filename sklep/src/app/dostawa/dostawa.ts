import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dostawa',
  styleUrl: './dostawa.css',
  templateUrl: './dostawa.html',
})
export class Dostawa implements OnInit, OnDestroy {
  ngOnInit(): void {
    console.log('Dostawa - komponent aktywny');
  }

  ngOnDestroy(): void {
    console.log('Dostawa - komponent usunięty');
  }
}

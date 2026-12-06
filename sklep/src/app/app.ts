import { Component, signal } from '@angular/core';
import { Menu, ViewName } from './menu/menu';
import { Zamowienie } from './zamowienie/zamowienie';
import { Dostawa } from './dostawa/dostawa';
import { Kontakt } from './kontakt/kontakt';
import { Tajny } from './tajny/tajny';

@Component({
  imports: [Menu, Zamowienie, Dostawa, Kontakt, Tajny],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  activeView = signal<ViewName>('zamowienie');
  pokazTajny = signal<boolean>(false);
}

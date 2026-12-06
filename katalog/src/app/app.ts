import { Component, signal } from '@angular/core';
import { Kategorie, ViewName } from './kategorie/kategorie';
import { Ryby } from './ryby/ryby';
import { Grzyby } from './grzyby/grzyby';
import { Auta } from './auta/auta';

@Component({
  imports: [Kategorie, Ryby, Grzyby, Auta],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  activeView = signal<ViewName>('ryby');
}

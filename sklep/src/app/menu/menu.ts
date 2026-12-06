import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export type ViewName = 'zamowienie' | 'dostawa' | 'kontakt';

@Component({
  imports: [FormsModule],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  readonly activeView = input.required<ViewName>();
  readonly viewSelected = output<ViewName>();
  readonly tajnyToggled = output<boolean>();

  protected readonly views: { id: ViewName; label: string }[] = [
    { id: 'zamowienie', label: 'Zamówienie' },
    { id: 'dostawa', label: 'Dostawa' },
    { id: 'kontakt', label: 'Kontakt' },
  ];
}

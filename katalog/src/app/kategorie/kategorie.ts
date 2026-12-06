import { Component, input, output } from '@angular/core';

export type ViewName = 'ryby' | 'grzyby' | 'auta';

@Component({
  imports: [],
  selector: 'app-kategorie',
  styleUrl: './kategorie.css',
  templateUrl: './kategorie.html',
})
export class Kategorie {
  readonly activeView = input.required<ViewName>();
  readonly viewSelected = output<ViewName>();

  protected readonly views: { id: ViewName; label: string }[] = [
    { id: 'ryby', label: 'Ryby' },
    { id: 'grzyby', label: 'Grzyby' },
    { id: 'auta', label: 'Auta' },
  ];

  protected readonly obrazy: Record<ViewName, string> = {
    ryby: 'pictures/fish.png',
    grzyby: 'pictures/grzyb.png',
    auta: 'pictures/auto.png',
  };
}

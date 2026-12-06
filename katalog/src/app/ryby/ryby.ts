import { Component, DoCheck, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ryba } from '../ryba';

@Component({
  imports: [FormsModule],
  selector: 'app-ryby',
  styleUrl: './ryby.css',
  templateUrl: './ryby.html',
})
export class Ryby implements OnInit, DoCheck, OnDestroy {
  ryby: Ryba[] = [
    { id: 1, nazwa: 'Gupik', cena: 8 },
    { id: 2, nazwa: 'Neon', cena: 12 },
    { id: 3, nazwa: 'Skalar', cena: 25 },
  ];

  idRyby: number | null = 1;
  private poprzednieId: number | null = 1;
  ilosc: number = 1;
  promocja: boolean = false;
  cena: number = 0;

  ngOnInit(): void {
    console.log('Ryby - komponent aktywny');
  }

  //przy kazdej zmianie ID wypisujemy poprzednia i aktualna wartosc
  ngDoCheck(): void {
    if (this.idRyby !== this.poprzednieId) {
      console.log(`ID ryby: poprzednia wartość ${this.poprzednieId}, aktualna wartość ${this.idRyby}`);
      this.poprzednieId = this.idRyby;
      if (!this.ryby.some((ryba) => ryba.id === this.idRyby)) {
        console.log('Nie ma takiej ryby');
      }
    }
  }

  ngOnDestroy(): void {
    console.log('Ryby - komponent usunięty');
  }

  oblicz(): void {
    const wybranaRyba = this.ryby.find((ryba) => ryba.id === this.idRyby);
    if (!wybranaRyba) {
      this.cena = 0;
      return;
    }
    this.cena = wybranaRyba.cena * this.ilosc * (this.promocja ? 0.9 : 1);
  }

  formatuj(kwota: number): string {
    return kwota.toFixed(2).replace('.', ',');
  }
}

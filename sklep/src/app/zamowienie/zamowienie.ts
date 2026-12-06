import { Component, DoCheck, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-zamowienie',
  styleUrl: './zamowienie.css',
  templateUrl: './zamowienie.html',
})
export class Zamowienie implements OnInit, DoCheck, OnDestroy {
  imie: string = '';
  private poprzednieImie: string = '';
  kwotaJednostkowa: number | null = null;
  ilosc: number = 1;
  platnosci: string[] = ['Gotówka', 'Karta', 'BLIK'];
  wybranaPlatnosc: string = 'Gotówka';
  staryKlient: boolean = false;
  regulamin: boolean = false;
  kwota: string = '0,00';

  ngOnInit(): void {
    console.log('Zamówienie - komponent aktywny');
  }

  //przy kazdej zmianie imienia wypisujemy poprzednia i aktualna wartosc
  ngDoCheck(): void {
    if (this.imie !== this.poprzednieImie) {
      console.log(`Imię: ${this.poprzednieImie} → ${this.imie}`);
      this.poprzednieImie = this.imie;
    }
  }

  ngOnDestroy(): void {
    console.log('Zamówienie - komponent usunięty');
  }

  oplac(): void {
    if (!this.imie.trim() || !this.kwotaJednostkowa || this.kwotaJednostkowa < 0) {
      console.log('Niepoprawne dane');
      return;
    }
    const nowaKwota = (this.kwotaJednostkowa * this.ilosc * (this.staryKlient ? 0.85 : 1))
      .toFixed(2)
      .replace('.', ',');
    if (nowaKwota !== this.kwota) {
      console.log(`Kwota: ${this.kwota} zł → ${nowaKwota} zł`);
      this.kwota = nowaKwota;
    }
  }
}

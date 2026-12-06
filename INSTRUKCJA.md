# Instrukcja na sprawdzian – Angular 22 (widoki, formularze Bootstrap, cykl życia)

Dwa zadania: **A. Katalog** (PDF „cykl życia”) i **B. Sklep internetowy** (PDF „Sklep_powtorka_2”).
Kod w każdym kroku jest *dopisywany* – nie wklejasz od razu gotowych plików. Całość działa (sprawdzone w przeglądarce).

Gotowe wersje do podejrzenia: <https://github.com/felipoo1906/angular-sprawdzian-powtorka> (prywatne repo, tylko edytowane pliki).

---

## 0. Wspólny start (oba zadania)

Terminal w folderze, w którym ma powstać projekt:

```powershell
ng new katalog --style=css --ssr=false --routing=true --ai-config=none
```

Jeśli CLI pyta interaktywnie: stylesheet = **CSS**, SSR = **No**, AI tools = **None**. Potem:

```powershell
cd katalog
ng add @ng-bootstrap/ng-bootstrap
```

To dodaje Bootstrapa do `angular.json` (na sprawdzianie może być już gotowy – wtedy pomiń). Komponenty generujesz **pojedynczo**:

```powershell
ng g c nazwa
```

Uruchomienie: `ng serve` → <http://localhost:4200>, konsola: **F12 → Console**.

### Ściągawka Bootstrap (gdzie co wpisać)

| Chcę | Klasa | Gdzie |
|---|---|---|
| Kontener strony | `container py-4` | `<main>` w app.html |
| Dwie kolumny 1:3 | `row` → `col-3` + `col-9` | app.html |
| Bloki jeden pod drugim, odstęp | `d-flex flex-column gap-3` | `<main>` w app.html |
| Pole tekstowe/liczbowe | `form-control` | `<input>` |
| Etykieta | `form-label` | `<label>` |
| Lista rozwijalna | `form-select` | `<select>` |
| Suwak | `form-range` | `<input type="range">` |
| Checkbox / radio | `form-check` (div) + `form-check-input` (input) + `form-check-label` (label) | |
| Radia w jednym rzędzie | dodatkowo `form-check-inline` | div |
| Przycisk niebieski (primary) | `btn btn-primary` | `<button>` |
| Wyśrodkowany nagłówek | `text-center` | `<h2>` |
| Padding / margines | `p-3`, `mt-3` | dowolny element |

### Ściągawka hooków (to, co jest w zadaniach)

| Hook | Kiedy | Użycie w zadaniach |
|---|---|---|
| `ngOnInit` | komponent utworzony | log „… komponent aktywny” |
| `ngOnDestroy` | komponent usunięty z widoku | log „… komponent usunięty” |
| `ngDoCheck` | przy każdym sprawdzaniu zmian | porównanie *poprzednia → aktualna* wartość pola |

Aby `@switch` / `@if` usuwał i tworzył komponent od nowa (reset formularza) – nic więcej nie robisz, to jego natura.

---
---

# ZADANIE A – Katalog

## A1. Projekt i komponenty

```powershell
ng new katalog --style=css --ssr=false --routing=true --ai-config=none
cd katalog
ng add @ng-bootstrap/ng-bootstrap
ng g c kategorie
ng g c ryby
ng g c grzyby
ng g c auta
ng g interface ryba
```

Obrazy (`fish.png`, `grzyb.png`, `auto.png`) wrzuć do **`public/pictures/`**.

## A2. Tytuł strony → `src/index.html`

Zmień tylko tag:

```html
<title>Katalog</title>
```

## A3. Komponent Kategorie (lewa kolumna)

**`src/app/kategorie/kategorie.ts`** – zastąp zawartość pliku:

```ts
import { Component, input, output } from '@angular/core';

export type ViewName = 'ryby' | 'grzyby' | 'auta';

@Component({
  imports: [],
  selector: 'app-kategorie',
  styleUrl: './kategorie.css',
  templateUrl: './kategorie.html',
})
export class Kategorie {
  readonly activeView = input.required<ViewName>();   // co jest teraz wybrane (z rodzica)
  readonly viewSelected = output<ViewName>();         // informacja dla rodzica, co kliknięto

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
```

**`src/app/kategorie/kategorie.html`**:

```html
<h3>Kategorie</h3>

@for (view of views; track view.id) {
  <div class="form-check">
    <input class="form-check-input" type="radio" name="kategoria" [id]="view.id"
      [checked]="activeView() === view.id" (change)="viewSelected.emit(view.id)">
    <label class="form-check-label" [for]="view.id">{{ view.label }}</label>
  </div>
}

<img class="img-fluid mt-3" [src]="obrazy[activeView()]">
```

- Radia z tym samym `name` wykluczają się wzajemnie.
- `img-fluid` = skalowanie z zachowaniem proporcji.

## A4. App – układ 1:3 i przełączanie widoków

**`src/app/app.ts`** – zastąp zawartość:

```ts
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
  activeView = signal<ViewName>('ryby');   // stan początkowy: Ryby
}
```

**`src/app/app.html`** – zastąp zawartość (usuń cały domyślny kod Angulara):

```html
<main class="container py-4">
  <div class="row">
    <app-kategorie class="col-3" [activeView]="activeView()" (viewSelected)="activeView.set($event)" />

    <section class="col-9">
      @switch (activeView()) {
      @case ('ryby') { <app-ryby /> }
      @case ('grzyby') { <app-grzyby /> }
      @case ('auta') { <app-auta /> }
      }
    </section>
  </div>
</main>
```

W tym momencie `ng serve` już pokazuje przełączanie kategorii i obrazek.

## A5. Grzyby i Auta (same nagłówki)

**`grzyby.html`**:

```html
<h3 class="text-center">Katalog grzybów</h3>
<p>Wybrana kategoria: Grzyby</p>
```

**`auta.html`**:

```html
<h3 class="text-center">Katalog aut</h3>
<p>Wybrana kategoria: Auta</p>
```

## A6. Interface Ryba → `src/app/ryba.ts`

```ts
export interface Ryba {
    id: number,
    nazwa: string,
    cena: number
}
```

## A7. Komponent Ryby – dane i formularz

**`ryby.ts`** – najpierw dane i pola (zastąp zawartość):

```ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ryba } from '../ryba';

@Component({
  imports: [FormsModule],      // FormsModule = potrzebne do [(ngModel)]
  selector: 'app-ryby',
  styleUrl: './ryby.css',
  templateUrl: './ryby.html',
})
export class Ryby {
  ryby: Ryba[] = [
    { id: 1, nazwa: 'Gupik', cena: 8 },
    { id: 2, nazwa: 'Neon', cena: 12 },
    { id: 3, nazwa: 'Skalar', cena: 25 },
  ];

  idRyby: number | null = 1;
  ilosc: number = 1;
  promocja: boolean = false;
  cena: number = 0;

  // 8 -> "8,00"
  formatuj(kwota: number): string {
    return kwota.toFixed(2).replace('.', ',');
  }
}
```

**`ryby.html`**:

```html
<h3 class="text-center">Zamówienie ryb</h3>

<label class="form-label" for="idRyby">Wybór ryby (ID)</label>
<input class="form-control" id="idRyby" type="number" [(ngModel)]="idRyby">

<ol>
  @for (ryba of ryby; track ryba.id) {
    <li>{{ ryba.nazwa }} - {{ formatuj(ryba.cena) }} zł</li>
  }
</ol>

<label class="form-label" for="ilosc">Ilość ryb: {{ ilosc }}</label>
<input class="form-range" id="ilosc" type="range" min="1" max="20" [(ngModel)]="ilosc">

<div class="form-check">
  <input class="form-check-input" id="promocja" type="checkbox" [(ngModel)]="promocja">
  <label class="form-check-label" for="promocja">Promocja (10%)</label>
</div>

<button class="btn btn-primary mt-3" type="button" (click)="oblicz()">Oblicz</button>
<p class="mt-2">Cena zamówienia: {{ formatuj(cena) }} zł</p>
```

- `<ol>` numeruje sam 1, 2, 3 = id ryb.
- Napis „Ilość ryb: …” aktualizuje się sam dzięki `[(ngModel)]`.

## A8. Obliczanie (przycisk „Oblicz”)

**`ryby.ts`** – dopisz metodę do klasy (np. nad `formatuj`):

```ts
  oblicz(): void {
    const wybranaRyba = this.ryby.find((ryba) => ryba.id === this.idRyby);
    if (!wybranaRyba) {            // błędne ID -> 0,00 zł
      this.cena = 0;
      return;
    }
    this.cena = wybranaRyba.cena * this.ilosc * (this.promocja ? 0.9 : 1);
  }
```

Test: ID 2, ilość 4 → **48,00**; z promocją → **43,20**.

## A9. Cykl życia – komunikaty w konsoli

**`ryby.ts`** – zmień importy z Angulara i nagłówek klasy:

```ts
import { Component, DoCheck, OnDestroy, OnInit } from '@angular/core';
...
export class Ryby implements OnInit, DoCheck, OnDestroy {
```

Dopisz pole pomocnicze (obok `idRyby`):

```ts
  private poprzednieId: number | null = 1;   // zaczynamy od wartości początkowej -> brak logu na starcie
```

Dopisz hooki do klasy (pod polami, nad `oblicz`):

```ts
  ngOnInit(): void {
    console.log('Ryby - komponent aktywny');
  }

  // przy kazdej zmianie ID wypisujemy poprzednia i aktualna wartosc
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
```

**`grzyby.ts`** i **`auta.ts`** – tak samo (importy + `implements` + dwa hooki). Przykład grzyby (w auta zamień na `Auta`):

```ts
import { Component, OnDestroy, OnInit } from '@angular/core';
...
export class Grzyby implements OnInit, OnDestroy {
  ngOnInit(): void {
    console.log('Grzyby - komponent aktywny');
  }

  ngOnDestroy(): void {
    console.log('Grzyby - komponent usunięty');
  }
}
```

(`implements ...` jest opcjonalne – hooki działają i bez niego, ale warto.)

## A10. Testy i dokumentacja

1. W projekcie utwórz folder **`dokumentacja`**.
2. `ng serve`, F12 → Console widoczna obok strony.
3. Wykonaj i zrób zrzuty (Win+Shift+S) do folderu `dokumentacja`:
   - ID 2, ilość 4, bez promocji → `48,00 zł`
   - to samo z promocją → `43,20 zł`
   - ID 5 + „Oblicz” → `0,00 zł`, w konsoli „Nie ma takiej ryby”
   - przełączanie kategorii Grzyby → Auta → Ryby (komunikaty aktywny/usunięty, formularz wraca do stanu początkowego)

---
---

# ZADANIE B – Sklep internetowy

## B1. Projekt i komponenty

```powershell
ng new sklep --style=css --ssr=false --routing=true --ai-config=none
cd sklep
ng add @ng-bootstrap/ng-bootstrap
ng g c menu
ng g c zamowienie
ng g c dostawa
ng g c kontakt
ng g c tajny
```

## B2. Układ strony (bloki jeden pod drugim, padding 20 px)

**`src/app/app.css`**:

```css
main {
  padding: 20px;
}
```

Sam `<main class="d-flex flex-column gap-3">` (bloki pod sobą, na pełną szerokość, z odstępem) wpiszesz w `app.html` w kroku B4 – tam powstają `app.ts` i `app.html`.

## B3. Komponent Menu

**`menu.ts`** – zastąp zawartość:

```ts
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
  readonly activeView = input.required<ViewName>();   // aktualny widok (z rodzica)
  readonly viewSelected = output<ViewName>();         // wybór z listy -> do rodzica
  readonly tajnyToggled = output<boolean>();          // checkbox tajny-komponent -> do rodzica

  protected readonly views: { id: ViewName; label: string }[] = [
    { id: 'zamowienie', label: 'Zamówienie' },
    { id: 'dostawa', label: 'Dostawa' },
    { id: 'kontakt', label: 'Kontakt' },
  ];
}
```

**`menu.html`**:

```html
<article class="p-3">
  <h1>Sklep internetowy</h1>

  <label class="form-label" for="widok">Wybierz widok:</label>
  <select class="form-select" id="widok" [ngModel]="activeView()" (ngModelChange)="viewSelected.emit($event)">
    @for (view of views; track view.id) {
      <option [value]="view.id">{{ view.label }}</option>
    }
  </select>

  <div class="form-check mt-3">
    <input class="form-check-input" id="tajny" type="checkbox" #tajny (change)="tajnyToggled.emit(tajny.checked)">
    <label class="form-check-label" for="tajny">tajny-komponent</label>
  </div>
</article>
```

(`#tajny` to zmienna szablonu – `tajny.checked` odczytuje stan checkboxa.)

**`menu.css`**:

```css
article {
  background-color: #DDEBFA;
}
```

## B4. App – przełączanie widoków i komponent Tajny

**`app.ts`** – zastąp zawartość:

```ts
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
  activeView = signal<ViewName>('zamowienie');   // stan początkowy
  pokazTajny = signal<boolean>(false);           // checkbox początkowo niezaznaczony
}
```

**`app.html`** – zastąp zawartość:

```html
<main class="d-flex flex-column gap-3">
  <app-menu [activeView]="activeView()" (viewSelected)="activeView.set($event)" (tajnyToggled)="pokazTajny.set($event)" />

  @switch (activeView()) {
  @case ('zamowienie') { <app-zamowienie /> }
  @case ('dostawa') { <app-dostawa /> }
  @case ('kontakt') { <app-kontakt /> }
  }

  @if (pokazTajny()) { <app-tajny /> }
</main>
```

`@if` jest **poza** `@switch` – dlatego zmiana widoku nie wpływa na Tajny.

## B5. Dostawa, Kontakt, Tajny

**`dostawa.html`** / **`dostawa.css`**:

```html
<article class="p-3">
  <h2 class="text-center">Dostawa</h2>
  <p>Informacje o dostawie zamówienia</p>
</article>
```

```css
article {
  background-color: #FFF0CC;
}
```

**`kontakt.html`** / **`kontakt.css`**:

```html
<article class="p-3">
  <h2 class="text-center">Kontakt</h2>
  <p>Kontakt ze sklepem</p>
</article>
```

```css
article {
  background-color: #FCE4E4;
}
```

**`tajny.ts`** – dopisz pole do klasy (wpisz **swój numer** zdającego):

```ts
export class Tajny {
  numerZdajacego: string = '0000';
}
```

**`tajny.html`** / **`tajny.css`**:

```html
<article class="p-3">
  <p>Tajny komponent – prace wykonał {{ numerZdajacego }}</p>
</article>
```

```css
article {
  background-color: #EDE2F8;
}
```

Test: lista rozwijalna zmienia widoki, checkbox pokazuje/ukrywa fioletowy blok.

## B6. Zamówienie – formularz

**`zamowienie.ts`** – zastąp zawartość (najpierw same pola):

```ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-zamowienie',
  styleUrl: './zamowienie.css',
  templateUrl: './zamowienie.html',
})
export class Zamowienie {
  imie: string = '';
  kwotaJednostkowa: number | null = null;
  ilosc: number = 1;
  platnosci: string[] = ['Gotówka', 'Karta', 'BLIK'];
  wybranaPlatnosc: string = 'Gotówka';
  staryKlient: boolean = false;
  regulamin: boolean = false;
  kwota: string = '0,00';
}
```

**`zamowienie.html`**:

```html
<article class="p-3">
  <h2 class="text-center">Zamówienie</h2>

  <label class="form-label" for="imie">Imię:</label>
  <input class="form-control" id="imie" type="text" [(ngModel)]="imie">

  <label class="form-label" for="kwotaJednostkowa">Kwota za sztukę [zł]:</label>
  <input class="form-control" id="kwotaJednostkowa" type="number" [(ngModel)]="kwotaJednostkowa">

  <label class="form-label" for="ilosc">Ilość: {{ ilosc }}</label>
  <input class="form-range" id="ilosc" type="range" min="1" max="10" [(ngModel)]="ilosc">

  <div>
    @for (platnosc of platnosci; track platnosc) {
      <div class="form-check form-check-inline">
        <input class="form-check-input" type="radio" name="platnosc" [id]="platnosc"
          [value]="platnosc" [(ngModel)]="wybranaPlatnosc">
        <label class="form-check-label" [for]="platnosc">{{ platnosc }}</label>
      </div>
    }
  </div>

  <div class="form-check">
    <input class="form-check-input" id="staryKlient" type="checkbox" [(ngModel)]="staryKlient">
    <label class="form-check-label" for="staryKlient">Stały klient – promocja 15%</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" id="regulamin" type="checkbox" [(ngModel)]="regulamin">
    <label class="form-check-label" for="regulamin">Zaakceptowano regulamin</label>
  </div>

  <button class="btn btn-primary mt-3" type="button" [disabled]="!regulamin" (click)="oplac()">Opłać</button>
  <p class="mt-2"><strong>Kwota do zapłaty: {{ kwota }} zł</strong></p>
</article>
```

**`zamowienie.css`**:

```css
article {
  background-color: #E3F3DF;
}
```

Uwaga: radia z `[(ngModel)]` **muszą** mieć `name="platnosc"` (to samo dla wszystkich) i `[value]`. `[disabled]="!regulamin"` → przycisk aktywny dopiero po zaakceptowaniu regulaminu. Przycisk woła `oplac()`, którego jeszcze nie ma – dopisz w następnym kroku (do tego czasu `ng serve` zgłosi błąd).

## B7. Obliczanie (przycisk „Opłać”)

**`zamowienie.ts`** – dopisz metodę do klasy:

```ts
  oplac(): void {
    if (!this.imie.trim() || !this.kwotaJednostkowa || this.kwotaJednostkowa < 0) {
      console.log('Niepoprawne dane');      // poprzedni wynik zostaje bez zmian
      return;
    }
    const nowaKwota = (this.kwotaJednostkowa * this.ilosc * (this.staryKlient ? 0.85 : 1))
      .toFixed(2)
      .replace('.', ',');
    this.kwota = nowaKwota;
  }
```

Sposób płatności nie wpływa na wynik – dlatego `wybranaPlatnosc` nie występuje w obliczeniach.

## B8. Cykl życia i komunikaty w konsoli

**`zamowienie.ts`** – importy i nagłówek klasy:

```ts
import { Component, DoCheck, OnDestroy, OnInit } from '@angular/core';
...
export class Zamowienie implements OnInit, DoCheck, OnDestroy {
```

Pole pomocnicze (obok `imie`):

```ts
  private poprzednieImie: string = '';
```

Hooki (pod polami, nad `oplac`):

```ts
  ngOnInit(): void {
    console.log('Zamówienie - komponent aktywny');
  }

  // przy kazdej zmianie imienia wypisujemy poprzednia i aktualna wartosc
  ngDoCheck(): void {
    if (this.imie !== this.poprzednieImie) {
      console.log(`Imię: ${this.poprzednieImie} → ${this.imie}`);
      this.poprzednieImie = this.imie;
    }
  }

  ngOnDestroy(): void {
    console.log('Zamówienie - komponent usunięty');
  }
```

W `oplac()` zamień końcówkę (`this.kwota = nowaKwota;`) na wersję z logiem zmiany kwoty:

```ts
    if (nowaKwota !== this.kwota) {
      console.log(`Kwota: ${this.kwota} zł → ${nowaKwota} zł`);
      this.kwota = nowaKwota;
    }
```

**`dostawa.ts`**, **`kontakt.ts`**, **`tajny.ts`** – tak samo, tylko `OnInit` + `OnDestroy`. Przykład dostawa:

```ts
import { Component, OnDestroy, OnInit } from '@angular/core';
...
export class Dostawa implements OnInit, OnDestroy {
  ngOnInit(): void {
    console.log('Dostawa - komponent aktywny');
  }

  ngOnDestroy(): void {
    console.log('Dostawa - komponent usunięty');
  }
}
```

W `tajny.ts` hooki dopisz obok pola `numerZdajacego` i zmień nazwę w logach na `Tajny`.

## B9. Testy

Imię `Anna`, regulamin zaznaczony, kliknij „Opłać” po każdym ustawieniu:

| Kwota za sztukę | Ilość | Stały klient | Oczekiwana kwota |
|---|---|---|---|
| 120 | 3 | nie | **360,00 zł** |
| 120 | 3 | tak | **306,00 zł** |
| 80 | 2 | tak | **136,00 zł** |

Dodatkowo sprawdź: puste imię lub kwota 0/ujemna → w konsoli „Niepoprawne dane”, wynik bez zmian; wpisywanie imienia → logi `Imię: An → Ann`; zmiana kwoty → `Kwota: 360,00 zł → 306,00 zł`; zmiana widoku → logi aktywny/usunięty; powrót do Zamówienia → pusty formularz i `0,00 zł`.

---

# Najczęstsze pułapki

- **`ngModel` nie działa / błąd „can't bind to ngModel”** → brak `FormsModule` w `imports` tego komponentu.
- **Komponent się nie wyświetla** → nie dodany do `imports` w `app.ts` albo literówka w selektorze (`<app-ryby />`).
- **Domyślny `app.html`** (ogromny blok Angulara) usuń w całości, inaczej strona pokaże logo i linki.
- **Obrazy** muszą być w `public/pictures/` i wołane jako `pictures/nazwa.png` (bez `public/`, bez `/` na początku).
- **Radio nie wykluczają się** → różne `name`. W Sklepie radia mają jedno `name="platnosc"`.
- **Log przy starcie** („poprzednia wartość…”) → pole pomocnicze `poprzednie…` musi startować od wartości początkowej pola.
- **Błąd typu przy pustym polu liczbowym** → pole `number | null` (puste `type="number"` daje `null`).
- Jeśli `ng serve` krzyczy o `oplac`/`oblicz` – dopisz metodę, szablon odwołuje się do niej.

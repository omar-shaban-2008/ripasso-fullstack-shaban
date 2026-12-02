import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProdottoService } from './services/prodotto-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  constructor() {
  inject(ProdottoService).getProdotti().subscribe({
    next:  dati => console.log('B', dati.length),
    error: err  => console.log('Errore', err.status)
  });
}
  
}
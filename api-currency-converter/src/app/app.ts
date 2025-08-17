import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencySelection } from "./components/currency-selection/currency-selection";

@Component({
  selector: 'app-root',
  imports: [CurrencySelection],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('api-currency-converter');
}

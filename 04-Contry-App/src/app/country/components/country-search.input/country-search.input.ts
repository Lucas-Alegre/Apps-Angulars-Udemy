import { Component, effect, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-country-search',
  imports: [],
  templateUrl: './country-search.input.html',
  styleUrl: './country-search.input.css',
})
export class CountrySearchInput {
  searchInput = signal('');
  placeholder = input.required<string>();

  outputInputSearch = output<string>();

  onSearch(value: string) {
    this.searchInput.set(value);
    console.log('Soy componenete hijo quele manda el dato al padre capital');
    this.outputInputSearch.emit(this.searchInput());
  }
}

import { Component } from '@angular/core';
import { CountrySearchInput } from '../../components/country-search.input/country-search.input';
import { CountryList } from '../../components/country-list/country-list';

@Component({
  selector: 'app-country-by-id',
  imports: [CountrySearchInput, CountryList],
  templateUrl: './country-by-id.html',
  styleUrl: './country-by-id.css',
})
export class CountryByCapital {
  onSearch(value: string) {
    console.log('Soy componente CountryByCapital:');
    console.log('Search', value);
  }
}

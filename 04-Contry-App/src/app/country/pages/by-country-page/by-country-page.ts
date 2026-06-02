import { Component } from '@angular/core';
import { CountryList } from '../../components/country-list/country-list';
import { CountrySearchInput } from '../../components/country-search.input/country-search.input';

@Component({
  selector: 'app-by-country-page',
  imports: [CountrySearchInput, CountryList],
  templateUrl: './by-country-page.html',
  styleUrl: './by-country-page.css',
})
export class ByCountryPage {

  onSearch(value: string) {
    console.log('Soy componente ByCountryPage:');
    console.log('Search', value);
  }
}

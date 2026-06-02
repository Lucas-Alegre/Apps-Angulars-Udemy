import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenuCountry } from '../../components/top-menu-country/top-menu-country';

@Component({
  selector: 'app-country-layout',
  imports: [RouterOutlet, TopMenuCountry],
  templateUrl: './country-layout.html',
  styleUrl: './country-layout.css',
})
export class CountryLayout {

}

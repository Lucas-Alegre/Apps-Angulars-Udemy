import { Routes } from '@angular/router';
import { CountryByCapital } from './pages/country-by-id/country-by-id';
import { CountryLayout } from './layouts/country-layout/country-layout';
import { Component } from '@angular/core';
import { CountryPage } from './pages/country-page/country-page';

export const countryRoutes: Routes = [
  {
    path: '',
    component: CountryLayout,
    children: [
      {
        path: 'country-by-capital',
        component: CountryByCapital,
      },
      {
        path: 'by-country',
        loadComponent: () =>
          import('./pages/by-country-page/by-country-page').then((m) => m.ByCountryPage),
      },
      {
        path: 'by-region',
        loadComponent: () =>
          import('./pages/by-region-page/by-region-page').then((m) => m.ByRegionPage),
      },
      {
        path: 'by/:code',
        component: CountryPage,
      },
      {
        path: '**',
        redirectTo: 'country-by-capital',
      },
    ],
  },
];

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountryById } from './country-by-id';

describe('CountryById', () => {
  let component: CountryById;
  let fixture: ComponentFixture<CountryById>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountryById]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CountryById);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

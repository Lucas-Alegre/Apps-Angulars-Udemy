import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopMenuCountry } from './top-menu-country';

describe('TopMenuCountry', () => {
  let component: TopMenuCountry;
  let fixture: ComponentFixture<TopMenuCountry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopMenuCountry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopMenuCountry);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

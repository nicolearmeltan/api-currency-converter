import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrencySelection } from './currency-selection';

describe('CurrencySelection', () => {
  let component: CurrencySelection;
  let fixture: ComponentFixture<CurrencySelection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrencySelection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurrencySelection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

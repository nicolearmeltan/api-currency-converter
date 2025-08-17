import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrencySelectionField } from './currency-selection-field';

describe('CurrencySelectionField', () => {
  let component: CurrencySelectionField;
  let fixture: ComponentFixture<CurrencySelectionField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrencySelectionField]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurrencySelectionField);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

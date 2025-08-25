import { Component, SimpleChanges } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ISupportedCodes } from '../../core/common/interfaces/supported-codes';
import { ExchangeRate } from '../../services/exchange-rate';
import { debounceTime, Subscription } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { roundToTwoDecimal } from '../../core/common/utils/computations';
import { getLocalStorage, setLocalStorage } from '../../core/common/utils/pesistence';
import { CurrencySelectionField, ICurrencySelectionField, ICurrencySelectionOutput } from "./currency-selection-field/currency-selection-field";
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-currency-selection',
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, ReactiveFormsModule, CurrencySelectionField, CommonModule],
  templateUrl: './currency-selection.html',
  styleUrl: './currency-selection.scss'
})
export class CurrencySelection {
  activeField = "field2";
  activeCode = "USD";
  field1Value = "PHP";
  field2Value = "USD";

  currencyCodes: ISupportedCodes[] = [];
  currentRates: Record<string, any> = {};
  inputFields: ICurrencySelectionField[] = [];

  //FormControls
  input1 = new FormControl();
  input2 = new FormControl();

  //Observables
  subscription$: Subscription = new Subscription();

  constructor(private exchangeRate: ExchangeRate) {

  }

  ngOnInit() {
    this.getSupportedCodes();
    this.getConversionRate({ val: 'USD', source: "input2" });
    this.subscription$.add(this.input1.valueChanges.pipe(debounceTime(700)).subscribe(data => this.inputUpdate(data, 'input1')));
    this.subscription$.add(this.input2.valueChanges.pipe(debounceTime(700)).subscribe(data => this.inputUpdate(data, 'input2')));
    this.input2.setValue(1);
    this.inputFields.push({
      name: 'input1',
      val: this.field1Value,
      currencyCodes: this.currencyCodes,
      formControl: this.input1
    },
      {
        name: 'input2',
        val: this.field2Value,
        currencyCodes: this.currencyCodes,
        formControl: this.input2
      })
  }

  ngOnDestroy() {
    this.subscription$.unsubscribe();
  }

  //retrieve supported currencies
  getSupportedCodes() {
    if (getLocalStorage('currencyCodes')) {
      let items = getLocalStorage('currencyCodes');
      this.currencyCodes = JSON.parse(items).codes;
      return;
    }

    return this.exchangeRate.getSupportedCodes().subscribe(data => {

      data.supported_codes.forEach(item => {
        this.currencyCodes.push({ code: item[0], country: item[1] });
      });

      setLocalStorage('currencyCodes', { dateRetrieved: new Date(), codes: this.currencyCodes });
    });
  }

  inputUpdate(data: Event, source: string) {
    if (source !== this.activeField) return;
    if (data !== null && this.currentRates) {
      if (source === 'input1') {
        this.input2.setValue(roundToTwoDecimal(Number(data) * this.currentRates[this.field2Value]));
      } else {
        this.input1.setValue(roundToTwoDecimal(Number(data) * this.currentRates[this.field1Value]));
      }
    }
  }

  //retrieve conversion rates triggers on init and dropdown change
  getConversionRate(fieldEvent: ICurrencySelectionOutput) {
    const { val, source } = fieldEvent;
    this.activeCode = val;
    this.activeField = source;

    if (this.field1Value === this.field2Value) {
      if (this.field1Value === this.activeField) {
        this.input2.setValue(this.input1.value);
      } else {
        this.input1.setValue(this.input2.value);
      }
      return;
    };

    if (getLocalStorage(this.activeCode) && JSON.parse(getLocalStorage(this.activeCode)).dateRetrieved == new Date().toLocaleDateString()) {
      let items = getLocalStorage(this.activeCode);
      this.currentRates = JSON.parse(items).rates;
      this.inputUpdate(this.activeField === 'input1' ? this.input1.value : this.input2.value, this.activeField);
    } else {
      this.exchangeRate.getConversionRates(val).subscribe(data => {
        this.currentRates = data.conversion_rates;
        setLocalStorage(data.base_code, { dateRetrieved: new Date().toLocaleDateString(), rates: data.conversion_rates });
        this.inputUpdate(this.activeField === 'input1' ? this.input1.value : this.input2.value, this.activeField);
      });
    }
  }


}

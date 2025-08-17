import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AbstractControl, ControlContainer, FormControl, FormGroupDirective, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ISupportedCodes } from '../../../core/common/interfaces/supported-codes';

export interface ICurrencySelectionField {
  name: string
  val: string;
  currencyCodes: ISupportedCodes[];
  formControl: FormControl;
}

export interface ICurrencySelectionOutput {
  val: string;
  source: string;
}

@Component({
  selector: 'app-currency-selection-field',
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, ReactiveFormsModule],
  templateUrl: './currency-selection-field.html',
  styleUrl: './currency-selection-field.scss',
  viewProviders: [{provide: ControlContainer, useExisting: FormGroupDirective}]
})
export class CurrencySelectionField {
  @Input() inputField!: ICurrencySelectionField;
  @Output() inputChange = new EventEmitter<ICurrencySelectionOutput>();
  @Output() selectChange = new EventEmitter<ICurrencySelectionOutput>();

  inputChanged() {
    this.inputChange.emit({val: this.inputField.val, source: this.inputField.name});
  }

  selectChanged() {
    this.selectChange.emit({val: this.inputField.val, source: this.inputField.name});
  }
}

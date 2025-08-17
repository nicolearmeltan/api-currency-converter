import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ISupportedCodes } from '../core/common/interfaces/supported-codes';
import { ISupportedCodesResponse } from '../core/common/http-response/supported-codes-response';
import { IConversionRates } from '../core/common/http-response/conversion-rates-response';

@Injectable({
  providedIn: 'root'
})
export class ExchangeRate {

  constructor(private httpClient: HttpClient) {}

  getSupportedCodes() {
    return this.httpClient.get<ISupportedCodesResponse>(`${environment.endpoint}${environment.apiKey}/codes`);
  }

  getConversionRates(code: string) {
    return this.httpClient.get<IConversionRates>(`${environment.endpoint}/${environment.apiKey}/latest/${code}`);
  }

}

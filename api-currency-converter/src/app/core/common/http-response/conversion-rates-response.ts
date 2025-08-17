import { IConversions } from "../interfaces/conversions";
import { IBase } from "./base-response";

export interface IConversionRates extends IBase {
  base_code: string;
  conversion_rates: Record<string, IConversions>;
}

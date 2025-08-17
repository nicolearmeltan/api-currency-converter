import { IBase } from "./base-response";

export interface ISupportedCodesResponse extends IBase {
  terms_of_use: string;
  supported_codes: any[]
}

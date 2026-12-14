import { IUsuarioSesion } from "./IUsuarioSesion";

export interface ISesion {
  token: string;
  empresaId: number;
  usuario: IUsuarioSesion;
}
import { IUsuario } from "./IUsuario";

export interface IGrupoTrabajo {
  id: number;
  grupo: string;
  activo: boolean;
  usuario: IUsuario;
}
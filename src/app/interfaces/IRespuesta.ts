export interface IRespuesta<T = any> {
  exito: boolean;
  message: string;
  data: T;
}
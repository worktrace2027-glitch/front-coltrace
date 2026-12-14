export interface IRespuestaLogin {
  token: string;
  empresa_id: number;
  usuario: {
    id: number;
    nombre: string;
    email: string;
    id_rol: number;
    rol: { id: number; rol: string; descripcion: string } | null;
  };
}
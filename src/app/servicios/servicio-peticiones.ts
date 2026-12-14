import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IRespuesta } from '../interfaces/IRespuesta';
import { environment } from '../../environments/environment.development';


type Parametros = Record<string, string | number | boolean | null | undefined>;

@Injectable({
  providedIn: 'root',
})
export class ServicioPeticiones {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  peticionGET<T = any>(url: string, parametros?: Parametros): Observable<IRespuesta<T>> {
    return this.http.get<IRespuesta<T>>(this.construirUrl(url), {
      params: this.construirParametros(parametros),
    });
  }

  peticionPOST<T = any>(url: string, datos: unknown = {}): Observable<IRespuesta<T>> {
    return this.http.post<IRespuesta<T>>(this.construirUrl(url), datos);
  }

  peticionPUT<T = any>(url: string, datos: unknown = {}): Observable<IRespuesta<T>> {
    return this.http.put<IRespuesta<T>>(this.construirUrl(url), datos);
  }

  peticionPATCH<T = any>(url: string, datos: unknown = {}): Observable<IRespuesta<T>> {
    return this.http.patch<IRespuesta<T>>(this.construirUrl(url), datos);
  }

  peticionDELETE<T = any>(url: string): Observable<IRespuesta<T>> {
    return this.http.delete<IRespuesta<T>>(this.construirUrl(url));
  }

  // Une la URL base con la ruta, sin importar si llevan o no "/" de más
  private construirUrl(url: string): string {
    return `${this.apiUrl.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`;
  }

  // Ignora los parámetros vacíos para no enviar "?nit=&activo="
  private construirParametros(parametros?: Parametros): HttpParams {
    let params = new HttpParams();

    Object.entries(parametros ?? {}).forEach(([clave, valor]) => {
      if (valor !== null && valor !== undefined && valor !== '') {
        params = params.set(clave, String(valor));
      }
    });

    return params;
  }
}

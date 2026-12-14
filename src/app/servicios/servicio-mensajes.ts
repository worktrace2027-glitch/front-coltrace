import { inject, Injectable } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { ModalCargando } from '../compartidos/modal-cargando/modal-cargando';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class ServicioMensajes {
  private readonly modal = inject(NzModalService);
  private cargandoRef?: NzModalRef;
  private router = inject(Router)

  private readonly opcionesBase = {
    nzCentered: true,
   /*  nzMaskStyle: {
      backgroundColor: 'rgba(8, 105, 157, 0.59)',
    }, */
  };

  informacion(titulo: string, contenido = '', alAceptar?: () => void): void {
    this.modal.info({
      nzTitle: titulo,
      nzContent: contenido,
      nzOkText: 'Aceptar'
    });
  }

  exito(titulo: string, contenido = '', alAceptar?: () => void): void {
    this.modal.success({
      nzTitle: titulo,
      nzContent: contenido,
      nzOkText: 'Aceptar'
    });
  }

  exitoTemporal(titulo: string, contenido = ''): Observable<unknown> {
    const ref = this.modal.success({
      nzTitle: titulo,
      nzContent: contenido,
      nzOkText: 'Aceptar',
    });

    setTimeout(() => ref.destroy(), 1100);

    return ref.afterClose;
  }

  error(titulo: string, contenido = '', alAceptar?: () => void): void {
    this.modal.error({
      nzTitle: titulo,
      nzContent: contenido,
      nzOkText: 'Aceptar'
    });
  }

  advertencia(titulo: string, contenido = '', alAceptar?: () => void): void {
    this.modal.warning({
      nzTitle: titulo,
      nzContent: contenido,
      nzOkText: 'Aceptar'
    });
  }

  // Devuelve true si el usuario acepta y false si cancela
  confirmar(titulo: string, contenido = ''): Promise<boolean> {
    return new Promise((resolver) => {
      this.modal.confirm({
        nzTitle: titulo,
        nzContent: contenido,
        nzOkText: 'Aceptar',
        nzCancelText: 'Cancelar',
        nzOnOk: () => resolver(true),
        nzOnCancel: () => resolver(false),
      });
    });
  }



  mostrarCargando(mensaje = 'Procesando, por favor espere...'): void {
    this.ocultarCargando(); // evita dejar dos abiertos a la vez

    this.cargandoRef = this.modal.create({
      nzContent: ModalCargando,
      nzData: { mensaje },
      nzClosable: false,
      nzMaskClosable: false,
      nzKeyboard: false,
      nzFooter: null,
      nzCentered: true,
      nzWidth: 300,
    });
  }

  ocultarCargando(): void {
    this.cargandoRef?.destroy();
    this.cargandoRef = undefined;
  }
}

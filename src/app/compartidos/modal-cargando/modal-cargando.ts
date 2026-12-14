import { Component, inject } from '@angular/core';
import { NZ_MODAL_DATA } from 'ng-zorro-antd/modal';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-modal-cargando',
  imports: [NzSpinModule],
  templateUrl: './modal-cargando.html',
  styleUrl: './modal-cargando.css',
})
export class ModalCargando {
  readonly datos = inject<{ mensaje: string }>(NZ_MODAL_DATA);
}

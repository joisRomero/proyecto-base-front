import { Component, Inject } from '@angular/core';
import { EmailValidator, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ClienteService } from '../../../../../../services/cliente.service';
import { SpaceValidator } from '../../../../../../validators/white-space.validator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { getErrorMessage } from '../../../../../../utils/form-util';
import { LoaderService } from '../../../../../shared/loader/loader.service';
import { ActualizarClienteRequest, CrearClienteRequest, ObtenerPorIdClienteRequest } from '../../../../../../interfaces/cliente';
import { AlertaService } from '../../../../../../utils/alerta.service';

@Component({
  selector: 'app-modal-new-edit-cliente',
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    CommonModule,
  ],
  templateUrl: './modal-new-edit-cliente.html'
})
export class ModalNewEditCliente {
  public form: FormGroup;
  public titulo: string = "Agregar"
  public getErrorMessage = getErrorMessage;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService,
    private loaderService: LoaderService,
    private alertaService: AlertaService,
    private modalActual: MatDialogRef<ModalNewEditCliente>,
    @Inject(MAT_DIALOG_DATA) private data: number
  ) {
    this.form = this.fb.group({
      nombres: ['', [Validators.required]],
      telefono: [''],
      email: [null, [Validators.email]],
    });

    if(data != null) {
      this.titulo = "Editar";
      this.obtenerPorId();
    }
  }

  obtenerPorId() {
    let obtenerRequest: ObtenerPorIdClienteRequest = {
      id: this.data
    }
    this.loaderService.show();
    this.clienteService.obtenerPorId(obtenerRequest).subscribe({
      next: (response) => {
        if(response.succeeded) {
          this.form.reset(response.data)
        }
      }
    })
  }

  guardar() {
    this.form.markAllAsTouched();
    if (this.form.valid) {
      if(this.data === null) {
        this.crear();
      } else {
        this.actualizar();
      }
    }
  }

  crear() {
    let request: CrearClienteRequest = {
      nombres: this.form.value.nombres,
      telefono: this.form.value.telefono,
      email: this.form.value.email
    };

    this.loaderService.show();
    this.clienteService.crear(request).subscribe({
      next: (response) => {
        if (response.succeeded) {
          this.alertaService.mostrarAlerta(response.message);
          this.modalActual.close('true')
        }
      }
    });
  }

  actualizar() {
    let request: ActualizarClienteRequest = {
      id: this.data,
      nombres: this.form.value.nombres,
      telefono: this.form.value.telefono,
      email: this.form.value.email
    }

    this.loaderService.show();
    this.clienteService.actualizar(request).subscribe({
      next: (response) => {
        if (response.succeeded) {
          this.alertaService.mostrarAlerta(response.message);
          this.modalActual.close('true')
        }
      }
    });

  }
}

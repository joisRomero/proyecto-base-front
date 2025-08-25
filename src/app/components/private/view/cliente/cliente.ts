import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import {
  EliminarClienteRequest,
  ObtenerTodoClienteRequest,
  ObtenerTodoClienteResponse,
} from '../../../../interfaces/cliente';
import { LoaderService } from '../../../shared/loader/loader.service';
import { MatDialog } from '@angular/material/dialog';
import { ClienteService } from '../../../../services/cliente.service';
import { ModalNewEditCliente } from './components/modal-new-edit-cliente/modal-new-edit-cliente';
import { ConstantString, ConstantValue } from '../../../../constants/constantes';
import { GeneralDialog } from '../../../shared/general-dialog/general-dialog';
import { GeneralDialogData } from '../../../../interfaces/general-dialog-data';
import { AlertaService } from '../../../../utils/alerta.service';

@Component({
  selector: 'app-cliente',
  imports: [
    MatButtonModule,
    MatPaginatorModule,
    MatTableModule,
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './cliente.html',
})
export class Cliente implements OnInit {
  public form: FormGroup;
  public displayedColumns: string[] = [
    'nombres',
    'telefono',
    'email',
    'estado',
    'acciones',
  ];
  public dataSource: ObtenerTodoClienteResponse[] = [];
  public totalRegistros: number = 0;
  public pageSize: number = 10;
  public pageNumber: number = 1;

  constructor(
    private fb: FormBuilder,
    private loaderService: LoaderService,
    private dialog: MatDialog,
    private clienteService: ClienteService,
    private alertaService: AlertaService
  ) {
    this.form = this.fb.group({
      busqueda: [''],
    });
  }

  ngOnInit(): void {
    this.obtenerTodo();
  }

  limpiarBusqueda() {
    this.form.controls['busqueda'].setValue('');
    this.obtenerTodo();
  }

  obtenerTodo() {
    let request: ObtenerTodoClienteRequest = {
      busqueda: this.form.value?.busqueda,
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
    };
    this.loaderService.show();
    this.clienteService.obtenerTodo(request).subscribe({
      next: (response) => {
        if (response.succeeded) {
          this.dataSource = response.data;
          this.totalRegistros = response.totalRecords;
        }
        this.totalRegistros = response.totalRecords;
      },
    });
  }

  cambiarPagina(event: PageEvent) {
    this.pageNumber = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.obtenerTodo();
  }

  agregar() {
    const dialogRef = this.dialog.open(ModalNewEditCliente, {
      width: ConstantValue.MODAL_M,
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'true') {
        this.obtenerTodo();
      }
    });
  }

  editar(item: ObtenerTodoClienteResponse) {
    const dialogRef = this.dialog.open(ModalNewEditCliente, {
      width: ConstantValue.MODAL_M,
      disableClose: true,
      data: item.id
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'true') {
        this.obtenerTodo();
      }
    });
  }

  eliminar(item: ObtenerTodoClienteResponse) {
    let data : GeneralDialogData = {
      titulo: ConstantString.CONFIRMACION,
      contenido: ConstantString.CONFIRMAR_ELIMINACION
    };

    this.dialog
      .open(GeneralDialog, {
        disableClose: false,
        data: data
      })
      .afterClosed()
      .subscribe((resultado) => {
        console.log(resultado)
        if (resultado === true) {
          let resquest: EliminarClienteRequest = {
            id: item.id
          };

          this.loaderService.show();
          this.clienteService.eliminar(resquest).subscribe({
            next: (response) => {
              if (response.succeeded) {
                this.alertaService.mostrarAlerta(response.message);
                this.obtenerTodo();
              }
            }
          });

        }
      })
  }
}

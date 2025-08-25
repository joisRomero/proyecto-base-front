import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  ObtenerTodoUsuarioRequest,
  ObtenerTodoUsuarioResponse,
} from '../../../../interfaces/usuario';
import { LoaderService } from '../../../shared/loader/loader.service';
import { MatDialog } from '@angular/material/dialog';
import { UsuarioService } from '../../../../services/usuario.service';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-usuario',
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
    MatMenuModule
  ],
  templateUrl: './usuario.html',
})
export class Usuario implements OnInit {
  public form: FormGroup;
  public displayedColumns: string[] = ['nombre', 'email', 'userName', 'estado' ,'fechaCreacion', 'acciones'];
  public dataSource: ObtenerTodoUsuarioResponse[] = [];
  public totalRegistros: number = 0;
  public pageSize: number = 10;
  public pageNumber: number = 1;

  constructor(
    private fb: FormBuilder,
    private loaderService: LoaderService,
    private dialog: MatDialog,
    private usuarioService: UsuarioService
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
    let request: ObtenerTodoUsuarioRequest = {
      busqueda: this.form.value?.busqueda,
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
    };
    this.loaderService.show();
    this.usuarioService.obtenerTodo(request).subscribe({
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
}

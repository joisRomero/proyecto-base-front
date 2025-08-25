import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { getErrorMessage } from '../../../utils/form-util';
import { AlertaService } from '../../../utils/alerta.service';
import { AccountService } from '../../../services/accountService.service';
import { Router } from '@angular/router';
import { AccountRequest, TokenAccount, Usuario } from '../../../interfaces/account';
import { LocalStorageService } from '../../../services/local-storage.service';
import { ConstantLocalStorage } from '../../../constants/constantes';
import { HttpErrorResponse } from '@angular/common/http';
import { LoaderService } from '../../shared/loader/loader.service';
import { Routes } from '@angular/router';
import { Layout } from '../../private/layout/layout';
import { Inicio } from '../../private/view/inicio/inicio';
import { Cliente } from '../../private/view/cliente/cliente';
import { privateRoutes } from '../../private/private.routes';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})

export class Login {
  public getErrorMessage = getErrorMessage;
  public form: FormGroup;
  public hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private alertaService: AlertaService,
    private accountService: AccountService,
    private router: Router,
    private localstorageServise: LocalStorageService,
    private loaderService: LoaderService,
    private storageService: StorageService
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  login() {  
    this.form.markAllAsTouched();
    if (this.form.valid) {
      const request: AccountRequest = {
        email : this.form.value.email,
        password: this.form.value.password
      }
      this.loaderService.show();
      this.accountService.account(request).subscribe({
        next: async (response) => {
          if(response.succeeded) {
            await this.accountService.iniciarSesion(response.data);
            this.router.navigateByUrl("inicio");
          }
        }
      })
    } 
  }
}

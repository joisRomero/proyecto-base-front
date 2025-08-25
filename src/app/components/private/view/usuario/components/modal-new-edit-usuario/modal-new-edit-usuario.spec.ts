import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalNewEditUsuario } from './modal-new-edit-usuario';

describe('ModalNewEditUsuario', () => {
  let component: ModalNewEditUsuario;
  let fixture: ComponentFixture<ModalNewEditUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalNewEditUsuario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalNewEditUsuario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

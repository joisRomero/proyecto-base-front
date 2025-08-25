import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Buffer } from 'buffer';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private iv: any;

  constructor(private storageService: StorageService) {
    this.iv = new Uint8Array(environment.iv);
    (window as any).Buffer = (window as any).Buffer || Buffer;
  }

  // Guardar un valor encriptado
  async setEncrypt<T>(key: string, value: T, password?: string): Promise<void> {
    try {
      const stringValue = JSON.stringify(value);
      
      // Si se proporciona una contraseña, encripta el valor
      if (password) {
        const encryptedData = await this.storageService.encryptData(stringValue, password, this.iv);
        localStorage.setItem(key, JSON.stringify(encryptedData.ciphertext));
      } else {
        localStorage.setItem(key, stringValue);
      }
    } catch (error) {
      console.error(`Error al guardar en localStorage con clave ${key}`, error);
    }
  }

  // Obtener y desencriptar un valor
  async getDecrypt<T>(key: string, password?: string): Promise<T | null> {
    try {
      const item = localStorage.getItem(key);
      if (!item) {
        return null;
      }

      // Si se proporciona una contraseña, intenta desencriptar
      if (password) {
        const encryptedObject = JSON.parse(item);
        const decryptedString = await this.storageService.decryptData(encryptedObject, this.iv, password);
        return JSON.parse(decryptedString) as T;
      } else {
        return JSON.parse(item) as T;
      }
    } catch (error) {
      console.error(
        `Error al obtener o desencriptar valor de localStorage con clave ${key}`,
        error
      );
      return null;
    }
  }


  // Guardar un valor
  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error al guardar en localStorage con clave ${key}`, error);
    }
  }

  // Obtener un valor
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch (error) {
      console.error(
        `Error al obtener valor de localStorage con clave ${key}`,
        error
      );
      return null;
    }
  }

  // Eliminar un valor
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error al eliminar clave ${key} de localStorage`, error);
    }
  }

  // Limpiar todo el localStorage
  clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error al limpiar el localStorage', error);
    }
  }

  // Verifica si existe una clave
  exists(key: string): boolean {
    return localStorage.getItem(key) !== null;
  }
}

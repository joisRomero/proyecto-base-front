import { Injectable } from '@angular/core';
import { Buffer } from 'buffer';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private stringToBuffer = (pass: string) => {
    const text = pass;
    const encoder = new TextEncoder();
    return encoder.encode(text);
  };

  async encryptData(text: string, password: string, iv: any) {
    const encodedPlaintext = new TextEncoder().encode(text);
    const secretKey = await window.crypto.subtle.importKey(
      'raw',
      this.stringToBuffer(password),
      {
        name: 'AES-GCM',
        length: 256,
      },
      true,
      ['encrypt', 'decrypt']
    );

    const ciphertext = await window.crypto.subtle.encrypt(
      {
        name: 'AES-GCM',
        iv,
      },
      secretKey,
      encodedPlaintext
    );

    return {
      ciphertext: Buffer.from(ciphertext).toString('base64'),
      iv: Buffer.from(iv).toString('base64'),
    };
  }

  async decryptData(ciphertext: string, iv: string, password: string) {
    const secretKey = await crypto.subtle.importKey(
      'raw',
      this.stringToBuffer(password),
      {
        name: 'AES-GCM',
        length: 256,
      },
      true,
      ['encrypt', 'decrypt']
    );

    const cleartext = await window.crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: Buffer.from(iv, 'base64'),
      },
      secretKey,
      Buffer.from(ciphertext, 'base64')
    );

    return new TextDecoder().decode(cleartext);
  }
}

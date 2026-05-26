import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorage {
  setFiltroAluno(filtro: string): void {
    localStorage.setItem('filtroAluno', filtro);
  }
  getFiltroAluno(): string | null {
    return localStorage.getItem('filtroAluno');
  }
}

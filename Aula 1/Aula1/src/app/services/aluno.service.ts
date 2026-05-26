import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IAluno, IDisciplina } from '../interfaces/aluno';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {
  private apiUrl = 'http://localhost:3000/alunos';

  constructor(private http: HttpClient) { }

  getAlunos(): Observable<IAluno[]> {
    return this.http.get<IAluno[]>(this.apiUrl);
  }

  getAlunoByRa(ra: string): Observable<IAluno> {
    return this.http.get<IAluno>(`${this.apiUrl}/${ra}`);
  }

  getDisciplinasByRa(ra: string): Observable<IDisciplina[]> {
    return this.http.get<IDisciplina[]>(`${this.apiUrl}/${ra}/disciplinas`);
  }

  updateAluno(ra: string, aluno: Partial<IAluno>): Observable<IAluno> {
    return this.http.put<IAluno>(`${this.apiUrl}/${ra}`, aluno);
  }
}

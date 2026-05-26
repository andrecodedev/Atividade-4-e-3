import { Component } from '@angular/core';
import { ICliente } from '../interfaces/cliente';

@Component({
  selector: 'app-cliente',
  standalone: false,
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class Cliente {
  mostrarTabela: boolean = true;
  filtroNome: string = '';
  clientes: ICliente[] = [
    { id: 1, nome: 'João', email: 'joao@teste', cidade: 'São Paulo', ativo: true },
    { id: 2, nome: 'Maria', email: 'maria@teste', cidade: 'Sorocaba', ativo: false },
    { id: 3, nome: 'Pedro', email: 'pedro@teste', cidade: 'Campinas', ativo: true },
  ];
  clienteSelecionado: ICliente | null = null;

  selecionarCliente(cliente: ICliente) {
    this.clienteSelecionado = cliente;
  }
  limparCliente() {
    this.clienteSelecionado = null;
  }
}

import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { IAluno, IDisciplina } from '../interfaces/aluno';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlunoDetalhe } from './aluno-detalhe/aluno-detalhe';
import { ToastService } from '../services/toast-service';
import { AlunoService } from '../services/aluno.service';

@Component({
  selector: 'app-aluno',
  standalone: false,
  templateUrl: './aluno.html',
  styleUrl: './aluno.css',
})
export class Aluno implements OnInit {
  @ViewChild('templateSucesso') templateSucesso!: TemplateRef<any>;

  alunos: IAluno[] = [];
  alunosTabela: IAluno[] = [];
  filtro: string = '';
  
  // Controle de detalhes
  alunoSelecionado: IAluno | null = null;
  disciplinasSelecionadas: IDisciplina[] = [];
  carregandoDetalhes: boolean = false;
  carregandoDisciplinas: boolean = false;
  erroMensagem: string = '';

  constructor(
    private modal: NgbModal,
    private toast: ToastService,
    private alunoService: AlunoService
  ) { }

  ngOnInit(): void {
    this.carregarAlunos();
  }

  carregarAlunos() {
    this.alunoService.getAlunos().subscribe({
      next: (dados) => {
        this.alunos = dados;
        this.filtrar();
        this.erroMensagem = '';
      },
      error: (err) => {
        this.erroMensagem = 'Erro ao carregar lista de alunos do servidor. Certifique-se de que a API está rodando.';
        console.error(err);
      }
    });
  }

  filtrar() {
    if (!this.filtro) {
      this.alunosTabela = this.alunos;
    } else {
      this.alunosTabela = this.alunos.filter(aluno => 
        aluno.nome.toLowerCase().includes(this.filtro.toLowerCase()) ||
        aluno.ra.toLowerCase().includes(this.filtro.toLowerCase())
      );
    }
  }

  verDetalhes(aluno: IAluno, content: any) {
    this.alunoSelecionado = null;
    this.disciplinasSelecionadas = [];
    this.carregandoDetalhes = true;
    this.carregandoDisciplinas = true;

    // Abre o modal de detalhes do aluno
    this.modal.open(content, { size: 'lg', centered: true });

    // 2. Buscar um aluno pelo RA (GET /alunos/:ra)
    this.alunoService.getAlunoByRa(aluno.ra).subscribe({
      next: (detalhes) => {
        this.alunoSelecionado = detalhes;
        this.carregandoDetalhes = false;
      },
      error: (err) => {
        this.carregandoDetalhes = false;
        console.error(err);
      }
    });

    // 3. Listar todas as disciplinas de um aluno (GET /alunos/:ra/disciplinas)
    this.alunoService.getDisciplinasByRa(aluno.ra).subscribe({
      next: (disciplinas) => {
        this.disciplinasSelecionadas = disciplinas;
        this.carregandoDisciplinas = false;
      },
      error: (err) => {
        this.carregandoDisciplinas = false;
        console.error(err);
      }
    });
  }

  editarAluno(aluno: IAluno) {
    const modalRef = this.modal.open(AlunoDetalhe, { size: 'lg', centered: true });
    modalRef.componentInstance.aluno = { ...aluno };
    modalRef.closed.subscribe((result) => {
      if (result && result.success) {
        this.carregarAlunos(); // Recarrega a listagem
        this.toast.show({ 
          template: this.templateSucesso, 
          classname: 'bg-dark text-white border-start border-4 border-success p-3 rounded-0', 
          delay: 6000 
        });
      }
    });
  }
}

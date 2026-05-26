import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IAluno, IDisciplina } from '../../interfaces/aluno';
import { AlunoService } from '../../services/aluno.service';

@Component({
  selector: 'app-aluno-detalhe',
  standalone: false,
  templateUrl: './aluno-detalhe.html',
  styleUrl: './aluno-detalhe.css',
})
export class AlunoDetalhe implements OnInit {
  formAluno: FormGroup;
  @Input() aluno!: IAluno;
  salvando: boolean = false;
  mensagemErro: string = '';

  constructor(
    public activeModal: NgbActiveModal,
    private alunoService: AlunoService
  ) {
    this.formAluno = new FormGroup({
      ra: new FormControl({ value: '', disabled: true }, Validators.required),
      nome: new FormControl('', [Validators.required, Validators.minLength(2)]),
      disciplinas: new FormArray([])
    });
  }

  ngOnInit(): void {
    if (this.aluno) {
      this.formAluno.patchValue({
        ra: this.aluno.ra,
        nome: this.aluno.nome
      });
      this.setDisciplinas(this.aluno.disciplinas || []);
    }
  }

  get disciplinasFormArray(): FormArray {
    return this.formAluno.get('disciplinas') as FormArray;
  }

  setDisciplinas(disciplinas: IDisciplina[]) {
    const formGroups = disciplinas.map(d => new FormGroup({
      codigo: new FormControl(d.codigo, Validators.required),
      nome: new FormControl(d.nome, Validators.required),
      professor: new FormControl(d.professor, Validators.required)
    }));
    const formArray = new FormArray(formGroups);
    this.formAluno.setControl('disciplinas', formArray);
  }

  addDisciplina() {
    const group = new FormGroup({
      codigo: new FormControl('', Validators.required),
      nome: new FormControl('', Validators.required),
      professor: new FormControl('', Validators.required)
    });
    this.disciplinasFormArray.push(group);
  }

  removeDisciplina(index: number) {
    this.disciplinasFormArray.removeAt(index);
  }

  onSubmit() {
    if (this.formAluno.valid) {
      this.salvando = true;
      this.mensagemErro = '';
      
      const formValue = this.formAluno.getRawValue();
      const payload: Partial<IAluno> = {
        nome: formValue.nome,
        disciplinas: formValue.disciplinas
      };

      this.alunoService.updateAluno(formValue.ra, payload).subscribe({
        next: (res) => {
          this.salvando = false;
          this.activeModal.close({ success: true, aluno: res });
        },
        error: (err) => {
          this.salvando = false;
          this.mensagemErro = 'Erro ao atualizar dados do aluno no servidor. Verifique a conexão.';
          console.error(err);
        }
      });
    }
  }
}

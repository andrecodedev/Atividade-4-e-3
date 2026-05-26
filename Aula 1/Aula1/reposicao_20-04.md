# Reposição — Front-End com Angular

**Data:** 20/04/2026  
**Disciplina:** Desenvolvimento Front-End  
**Projeto:** `Aula1` (Angular)

---

## 1. Visão Geral

Nesta aula de reposição foram abordados os seguintes temas:

- Criação do componente **Aluno** com listagem, filtro e ações CRUD
- Criação do componente modal **AlunoDetalhe** com **Reactive Forms**
- Integração com **NgbModal** (ng-bootstrap) para abertura de modais
- Integração com **NgbToast** (ng-bootstrap) para notificações
- Uso do serviço **ToastService** com signals do Angular
- Uso de **Bootstrap Icons** (`bootstrap-icons`)

---

## 2. Interface `IAluno`

Arquivo: `src/app/interfaces/aluno.ts`

```typescript
export interface IAluno {
    ra: string;
    nome: string;
    email: string;
    curso: string;
    ativo: boolean;
}
```

Define o contrato de dados para um aluno com os campos: RA, nome, e-mail, curso e status ativo.

---

## 3. Componente `Aluno`

### 3.1 Classe (`aluno.ts`)

```typescript
@Component({
  selector: 'app-aluno',
  standalone: false,
  templateUrl: './aluno.html',
  styleUrl: './aluno.css',
})
export class Aluno implements OnInit {
  @ViewChild('template') template!: TemplateRef<any>;
  @ViewChild('templateExcluir') templateExcluir!: TemplateRef<any>;
  filtro: string = '';
  alunos: IAluno[] = [ /* dados iniciais */ ];
  alunosTabela: IAluno[] = this.alunos;

  constructor(
    private storage: LocalStorage,
    private modal: NgbModal,
    private toast: ToastService
  ) { }
}
```

**Conceitos utilizados:**

| Elemento | Descrição |
|---|---|
| `@ViewChild('template')` | Vincula uma referência `#template` do HTML à propriedade do componente |
| `TemplateRef<any>` | Tipo que representa um `<ng-template>` no Angular |
| `NgbModal` | Serviço do ng-bootstrap para abrir modais |
| `ToastService` | Serviço customizado para exibir notificações toast |
| `LocalStorage` | Serviço customizado para persistência do filtro no localStorage |

### 3.2 Métodos

| Método | Descrição |
|---|---|
| `filtrar()` | Filtra `alunosTabela` com base na string `filtro` (case-insensitive) e persiste no localStorage |
| `adicionarAluno()` | Abre o modal `AlunoDetalhe` sem dados e exibe toast de sucesso ao fechar |
| `editarAluno(aluno)` | Abre o modal `AlunoDetalhe` com os dados do aluno selecionado |
| `excluirAluno(ra)` | Exibe toast de confirmação de exclusão |

### 3.3 Template (`aluno.html`)

- Campo de filtro com `[(ngModel)]` para two-way binding
- Tabela com `*ngFor` iterando sobre `alunosTabela`
- Botões de editar e excluir por linha
- `<ng-template #template>` com conteúdo do toast de sucesso
- `<ng-template #templateExcluir>` com conteúdo do toast de exclusão

```html
<ng-template #template>
    <div class="toast-header">
        <strong class="me-auto">Sucesso</strong>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
        Aluno adicionado com sucesso!
    </div>
</ng-template>
```

---

## 4. Componente Modal `AlunoDetalhe`

Gerado com:
```bash
ng g c aluno/AlunoDetalhe
```

### 4.1 Classe (`aluno-detalhe.ts`)

```typescript
export class AlunoDetalhe implements OnInit {
  formAluno: FormGroup;
  @Input() aluno: IAluno | undefined;

  constructor(public activeModal: NgbActiveModal) {
    this.formAluno = new FormGroup({
      ra:    new FormControl(null, [Validators.required, Validators.maxLength(10)]),
      nome:  new FormControl(null, Validators.required),
      email: new FormControl(null, Validators.required),
      curso: new FormControl(null, Validators.required),
      ativo: new FormControl(true, Validators.required)
    });
  }

  ngOnInit(): void {
    if (this.aluno) {
      this.formAluno.setValue(this.aluno); // preenche o formulário no modo edição
    }
  }

  onSubmit() {
    this.activeModal.close(true);
  }
}
```

**Conceitos utilizados:**

| Elemento | Descrição |
|---|---|
| `@Input() aluno` | Recebe o aluno a editar (ou `undefined` para novo cadastro) |
| `NgbActiveModal` | Controla o modal atual — `close()` retorna resultado, `dismiss()` cancela |
| `FormGroup` | Agrupa os controles do formulário (Reactive Forms) |
| `FormControl` | Representa um campo individual com seu valor e validadores |
| `Validators` | Classe com validadores prontos (`required`, `maxLength`, etc.) |
| `setValue()` | Preenche todos os campos do formulário com um objeto |

### 4.2 Template (`aluno-detalhe.html`)

- Formulário com `[formGroup]="formAluno"` e `(ngSubmit)="onSubmit()"`
- Cada campo usa `formControlName`
- Mensagens de erro exibidas com `*ngIf` verificando `invalid && (dirty || touched)`

```html
<form [formGroup]="formAluno" (ngSubmit)="onSubmit()">
  <input formControlName="ra" class="form-control">
  <div *ngIf="formAluno.get('ra')?.invalid && formAluno.get('ra')?.touched">
    <div *ngIf="formAluno.get('ra')?.getError('required')">RA é obrigatório</div>
  </div>
  <!-- demais campos... -->
  <button type="submit" class="btn btn-outline-primary">Salvar</button>
  <button type="button" (click)="activeModal.dismiss()">Fechar</button>
</form>
```

---

## 5. Toast com NgbToast

### 5.1 `ToastService` (`services/toast-service.ts`)

Serviço `providedIn: 'root'` que gerencia uma lista de toasts usando **signals**:

```typescript
@Injectable({ providedIn: 'root' })
export class ToastService {
    private readonly _toasts = signal<Toast[]>([]);
    readonly toasts = this._toasts.asReadonly();

    show(toast: Toast)   { this._toasts.update(t => [...t, toast]); }
    remove(toast: Toast) { this._toasts.update(t => t.filter(x => x !== toast)); }
    clear()              { this._toasts.set([]); }
}
```

### 5.2 `ToastsContainer` (`services/toast-container.ts`)

Componente responsável por renderizar os toasts na tela:

```typescript
@Component({
    selector: 'app-toasts',
    standalone: false,
    host: { class: 'toast-container position-fixed top-0 end-0 p-3', style: 'z-index: 1200' },
    template: `
        @for (toast of toastService.toasts(); track toast) {
            <ngb-toast [class]="toast.classname" [autohide]="true" [delay]="toast.delay || 5000"
                       (hidden)="toastService.remove(toast)">
                <ng-template [ngTemplateOutlet]="toast.template"></ng-template>
            </ngb-toast>
        }
    `
})
export class ToastsContainer { ... }
```

O seletor `<app-toasts>` foi adicionado em `app.html` fora do container principal, para que os toasts apareçam em qualquer página da aplicação:

```html
<div class="container">
  <app-menu-superior></app-menu-superior>
  <router-outlet />
</div>
<app-toasts></app-toasts>
```

---

## 6. Bootstrap Icons

Instalação:
```bash
npm i bootstrap-icons
```

Configuração em `angular.json` (seção `styles`):
```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "node_modules/bootstrap-icons/font/bootstrap-icons.css",
  "src/styles.css"
]
```

Uso no template:
```html
<i class="bi bi-search"></i> Filtrar
<i class="bi bi-plus"></i>   Add.
<i class="bi bi-pencil"></i>
<i class="bi bi-trash"></i>
```

---

## 7. Registro no `AppModule`

```typescript
declarations: [
  // ... componentes anteriores
  Aluno,
  AlunoDetalhe,
  ToastsContainer
],
imports: [
  // ...
  NgbToastModule,
  NgTemplateOutlet
]
```

> **Atenção:** `ToastsContainer` é um **componente** declarado em `declarations`, não um serviço — não deve ser injetado via construtor.

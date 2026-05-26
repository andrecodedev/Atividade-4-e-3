# Aula 9 — Front-End com Angular

**Data:** 13/04/2026  
**Disciplina:** Desenvolvimento Front-End  
**Projeto:** `Aula1` (Angular)

---

## 1. Visão Geral

Nesta aula foram abordadas as duas abordagens de formulários do Angular: **Template Driven Forms** e **Reactive Forms**. Cada abordagem foi implementada como uma rota filha de `TelaPai` — `TelaFilho1` usando Template Driven Forms e `TelaFilho2` usando Reactive Forms.

---

## 2. Módulos Necessários

Para utilizar formulários no Angular é preciso importar os módulos correspondentes no `AppModule`:

```typescript
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    // ...
    FormsModule,         // Template Driven Forms
    ReactiveFormsModule  // Reactive Forms
  ]
})
export class AppModule { }
```

| Módulo                | Abordagem             | Importação necessária       |
|-----------------------|-----------------------|-----------------------------|
| `FormsModule`         | Template Driven Forms | `@angular/forms`            |
| `ReactiveFormsModule` | Reactive Forms        | `@angular/forms`            |

---

## 3. Template Driven Forms — `TelaFilho1`

No **Template Driven Forms**, a lógica de validação é declarada diretamente no template HTML usando diretivas e atributos do Angular. O Angular cria o modelo do formulário automaticamente a partir do template.

### 3.1 Classe (`tela-filho1.ts`)

```typescript
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-tela-filho1',
  standalone: false,
  templateUrl: './tela-filho1.html',
  styleUrl: './tela-filho1.css',
})
export class TelaFilho1 {
  usuario: any = {};

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log(this.usuario);
    } else {
      console.log("Formulário inválido");
    }
  }
}
```

**Conceitos principais:**

| Elemento              | Descrição                                                                 |
|-----------------------|---------------------------------------------------------------------------|
| `usuario: any = {}`   | Objeto que recebe os dados do formulário via two-way binding              |
| `NgForm`              | Tipo que representa o formulário no Angular (importado de `@angular/forms`) |
| `form.valid`          | Propriedade booleana que indica se todos os campos do formulário são válidos |

### 3.2 Template (`tela-filho1.html`)

```html
<h1>Exemplo Template Driven Forms</h1>
<form #form="ngForm" (ngSubmit)="onSubmit(form)">
    <div>
        <label class="form-label" for="nome">Nome:</label>
        <input name="nome" class="form-control" type="text" id="nome"
               [(ngModel)]="usuario.nome" required>
    </div>
    <div>
        <label class="form-label" for="email">Email:</label>
        <input name="email" class="form-control" type="email"
               [(ngModel)]="usuario.email" required email>
    </div>
    <button type="submit">Enviar</button>
</form>
```

**Elementos do template:**

| Elemento / Atributo       | Descrição                                                                      |
|---------------------------|--------------------------------------------------------------------------------|
| `#form="ngForm"`          | Cria uma variável de referência local que representa o formulário Angular      |
| `(ngSubmit)="onSubmit(form)"` | Evento disparado ao submeter o formulário; passa o objeto `NgForm`       |
| `[(ngModel)]="usuario.nome"` | Two-way binding: sincroniza o campo com a propriedade do componente       |
| `name="nome"`             | Obrigatório para campos com `ngModel`; identifica o controle dentro do `NgForm`|
| `required`                | Atributo HTML5 de validação; torna o campo obrigatório                         |
| `email`                   | Diretiva Angular que valida o formato de e-mail                                |

**Fluxo de funcionamento:**

1. O usuário preenche os campos — `[(ngModel)]` atualiza `usuario` em tempo real.
2. Ao clicar em "Enviar", o evento `(ngSubmit)` é disparado.
3. O método `onSubmit(form)` verifica `form.valid`.
4. Se válido, os dados de `this.usuario` são exibidos no console.
5. Se inválido, uma mensagem de erro é exibida no console.

---

## 4. Reactive Forms — `TelaFilho2`

No **Reactive Forms**, a estrutura e as regras de validação do formulário são definidas **na classe do componente** (TypeScript), não no template. O template apenas referencia os controles criados na classe.

### 4.1 Classe (`tela-filho2.ts`)

```typescript
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-tela-filho2',
  standalone: false,
  templateUrl: './tela-filho2.html',
  styleUrl: './tela-filho2.css',
})
export class TelaFilho2 implements OnInit {
  form!: FormGroup;

  ngOnInit() {
    this.form = new FormGroup({
      nome: new FormControl('', Validators.required),
      email: new FormControl('',
        [Validators.required, Validators.email]),
    });
  }

  onSubmit() {
    if (this.form.valid) {
      alert('Salvo com sucesso!');
    } else {
      this.form.markAllAsTouched();
    }
  }
}
```

**Conceitos principais:**

| Elemento                    | Descrição                                                                        |
|-----------------------------|----------------------------------------------------------------------------------|
| `FormGroup`                 | Agrupa múltiplos `FormControl`; representa o formulário como um todo            |
| `FormControl`               | Representa um único campo do formulário com valor inicial e validadores          |
| `Validators.required`       | Validador que torna o campo obrigatório                                          |
| `Validators.email`          | Validador que exige formato de e-mail válido                                     |
| `form!: FormGroup`          | `!` (non-null assertion) — o campo será inicializado antes de ser usado          |
| `OnInit` / `ngOnInit()`     | Ciclo de vida; o formulário é criado aqui para garantir que o componente está pronto |
| `markAllAsTouched()`        | Marca todos os controles como "tocados", exibindo os erros de validação          |

### 4.2 Template (`tela-filho2.html`)

```html
<h1>Exemplo Reactive Forms</h1>
<form [formGroup]="form" (ngSubmit)="onSubmit()">
    <div>
        <label class="form-label" for="nome">Nome:</label>
        <input class="form-control" type="text" formControlName="nome">
        <div *ngIf="form.get('nome')?.invalid && form.get('nome')?.touched"
             class="alert alert-danger">
            O nome é obrigatório.
        </div>
    </div>
    <div>
        <label class="form-label" for="email">Email:</label>
        <input class="form-control" type="email" formControlName="email">
        <div *ngIf="form.get('email')?.invalid && form.get('email')?.touched"
             class="alert alert-danger">
            <div *ngIf="form.get('email')?.getError('required')">E-mail é obrigatório</div>
            <div *ngIf="form.get('email')?.getError('email')">E-mail não está no formato correto</div>
        </div>
    </div>
    <button class="btn btn-primary" type="submit">Enviar</button>
</form>
```

**Elementos do template:**

| Elemento / Atributo               | Descrição                                                                        |
|-----------------------------------|----------------------------------------------------------------------------------|
| `[formGroup]="form"`              | Vincula o elemento `<form>` ao `FormGroup` criado na classe                      |
| `formControlName="nome"`          | Vincula o `<input>` ao `FormControl` de nome `"nome"` dentro do `FormGroup`     |
| `form.get('nome')`                | Obtém a referência ao `FormControl` pelo nome                                    |
| `?.invalid`                       | `true` quando o controle não passa nas validações                                |
| `?.touched`                       | `true` quando o controle já recebeu foco e foi abandonado pelo usuário           |
| `getError('required')`            | Retorna o erro específico `required`, se presente                                |
| `getError('email')`               | Retorna o erro específico `email`, se presente                                   |

**Fluxo de funcionamento:**

1. O `FormGroup` é criado em `ngOnInit()` com os controles e validadores.
2. O template é vinculado ao `FormGroup` via `[formGroup]`.
3. Ao submeter, `onSubmit()` verifica `this.form.valid`.
4. Se válido, exibe o `alert` de sucesso.
5. Se inválido, chama `markAllAsTouched()` para que todos os erros sejam exibidos imediatamente.

---

## 5. Comparativo: Template Driven vs. Reactive Forms

| Característica              | Template Driven Forms                    | Reactive Forms                                 |
|-----------------------------|------------------------------------------|------------------------------------------------|
| Onde a lógica fica          | No template (HTML)                       | Na classe (TypeScript)                         |
| Módulo necessário           | `FormsModule`                            | `ReactiveFormsModule`                          |
| Criação do formulário       | Automática (Angular lê o template)       | Manual (`new FormGroup(...)` na classe)        |
| Vinculação ao campo         | `[(ngModel)]` + `name`                  | `formControlName` + `[formGroup]`              |
| Validação                   | Atributos HTML (`required`, `email`)     | `Validators` no TypeScript                     |
| Referência ao formulário    | `#form="ngForm"` (variável de template)  | `this.form` (propriedade da classe)            |
| Acesso ao controle          | Via objeto `NgForm` passado ao método    | `this.form.get('campo')`                       |
| Testabilidade               | Mais difícil (depende do DOM)            | Mais fácil (lógica isolada na classe)          |
| Indicado para               | Formulários simples                      | Formulários complexos e dinâmicos              |

---

## 6. Rotas — Acesso aos Formulários

Os componentes `TelaFilho1` e `TelaFilho2` são acessíveis como **rotas filhas** de `TelaPai`:

```typescript
{
  path: 'tela-pai', component: TelaPai, children: [
    { path: 'tela-filho1', component: TelaFilho1 },
    { path: 'tela-filho2', component: TelaFilho2 }
  ]
}
```

O template de `TelaPai` exibe links de navegação e o `<router-outlet>` que renderiza o filho ativo:

```html
<div class="row">
    <div class="col-md-3">
        <ul>
            <li><a routerLink="/tela-pai/tela-filho1">Tela Filho 1</a></li>
            <li><a routerLink="/tela-pai/tela-filho2">Tela Filho 2</a></li>
        </ul>
    </div>
    <div class="col-md-9">
        <router-outlet />
    </div>
</div>
```

| URL                             | Componente renderizado |
|---------------------------------|------------------------|
| `/tela-pai/tela-filho1`         | `TelaFilho1` (Template Driven Forms) |
| `/tela-pai/tela-filho2`         | `TelaFilho2` (Reactive Forms)        |

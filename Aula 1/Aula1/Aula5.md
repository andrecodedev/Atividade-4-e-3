# Aula 5 — Front-End com Angular

**Data:** 23/03/2026  
**Disciplina:** Desenvolvimento Front-End  
**Projeto:** `Aula1` (Angular)

---

## 1. Visão Geral

Nesta aula foram abordados dois grandes tópicos: o uso de **interfaces TypeScript** e da **nova sintaxe de controle de fluxo do Angular** (`@if` / `@for`) no componente `Cliente`, e a configuração de **rotas filhas** (*child routes*) com os componentes `TelaPai`, `TelaFilho1` e `TelaFilho2`.

---

## 2. Interface TypeScript — `ICliente`

Foi criado o arquivo `src/app/interfaces/cliente.ts` para definir o contrato dos objetos de cliente utilizados no componente:

```typescript
export interface ICliente {
    id: number;
    nome: string;
    email: string;
    cidade: string;
}
```

**Por que usar interfaces?**

- Garantem **tipagem forte** em tempo de compilação.
- Eliminam erros de propriedade inexistente ou com tipo errado.
- Melhoram o autocomplete e a legibilidade do código.
- Servem como contrato entre camadas (componente, serviço, etc.).

---

## 3. Componente `Cliente`

### 3.1 Classe (`cliente.ts`)

```typescript
import { Component } from '@angular/core';
import { ICliente } from '../interfaces/cliente';

export class Cliente {
  mostrarTabela: boolean = true;
  clientes: ICliente[] = [
    { id: 1, nome: 'João',  email: 'joao@teste',  cidade: 'São Paulo' },
    { id: 2, nome: 'Maria', email: 'maria@teste', cidade: 'Sorocaba' },
    { id: 3, nome: 'Pedro', email: 'pedro@teste', cidade: 'Campinas' },
  ];
  clienteSelecionado: ICliente | null = null;

  selecionarCliente(cliente: ICliente) {
    this.clienteSelecionado = cliente;
  }
  limparCliente() {
    this.clienteSelecionado = null;
  }
}
```

**Conceitos do TypeScript demonstrados:**

| Conceito             | Exemplo                          | Descrição                                          |
|----------------------|----------------------------------|----------------------------------------------------|
| Array tipado         | `clientes: ICliente[]`           | Lista de objetos que seguem a interface `ICliente` |
| União com null       | `ICliente \| null`               | Propriedade que pode ser um objeto ou `null`       |
| Parâmetro tipado     | `selecionarCliente(c: ICliente)` | Método que recebe um objeto do tipo `ICliente`     |

---

## 4. Nova Sintaxe de Controle de Fluxo (Angular 17+)

O Angular 17 introduziu uma **nova sintaxe nativa de controle de fluxo** nos templates, substituindo as diretivas estruturais `*ngIf` e `*ngFor`. A nova sintaxe é mais legível e não requer importação de módulos adicionais.

### 4.1 Bloco `@if`

```html
@if (condicao) {
  <!-- conteúdo exibido quando verdadeiro -->
}
```

**Comparação com a sintaxe antiga:**

| Sintaxe antiga (`*ngIf`)              | Nova sintaxe (`@if`)           |
|---------------------------------------|--------------------------------|
| `<table *ngIf="mostrarTabela">`       | `@if (mostrarTabela) { ... }`  |
| Requer `CommonModule` ou `NgIf`       | Nativo, sem importação extra   |

Exemplo no componente `Cliente`:

```html
<input type="checkbox" [(ngModel)]="mostrarTabela" class="form-check-input">
<label class="form-check-label">Mostrar tabela</label>

@if (mostrarTabela) {
  <table class="table table-striped table-hover">
    ...
  </table>
}
```

### 4.2 Bloco `@for`

```html
@for (item of lista; track item.id) {
  <!-- repetido para cada item -->
}
```

A cláusula **`track`** é obrigatória e informa ao Angular qual propriedade identifica unicamente cada item da lista, otimizando a atualização do DOM.

**Comparação com a sintaxe antiga:**

| Sintaxe antiga (`*ngFor`)                          | Nova sintaxe (`@for`)                      |
|----------------------------------------------------|--------------------------------------------|
| `<tr *ngFor="let c of clientes">`                  | `@for (c of clientes; track c.id) { ... }` |
| `trackBy` opcional                                 | `track` obrigatório                        |

Exemplo no componente `Cliente`:

```html
<tbody>
  @for (cliente of clientes; track cliente.id) {
    <tr>
      <th>{{ cliente.id }}</th>
      <td>{{ cliente.nome }}</td>
      <td>{{ cliente.email }}</td>
      <td>{{ cliente.cidade }}</td>
      <td>
        <button class="btn btn-primary" (click)="selecionarCliente(cliente)">
          Detalhes
        </button>
      </td>
    </tr>
  }
</tbody>
```

---

## 5. Pipe `json`

O **pipe `json`** serializa um objeto JavaScript para uma string JSON e a exibe no template. É muito útil para **depuração** durante o desenvolvimento:

```html
@if (clienteSelecionado != null) {
  {{ clienteSelecionado | json }}
  <button class="btn btn-secondary" (click)="limparCliente()">Fechar</button>
}
```

**Saída esperada:**
```json
{ "id": 1, "nome": "João", "email": "joao@teste", "cidade": "São Paulo" }
```

> O pipe `json` é parte do `CommonModule` e não requer importação adicional quando se usa `BrowserModule`.

---

## 6. Template completo do `Cliente` (`cliente.html`)

```html
<input type="checkbox" [(ngModel)]="mostrarTabela" class="form-check-input" id="mostrarTabela">
<label class="form-check-label" for="mostrarTabela">Mostrar tabela</label>

@if (mostrarTabela) {
  <table class="table table-striped table-hover">
    <thead>
      <tr>
        <th scope="col">Id</th>
        <th scope="col">Nome</th>
        <th scope="col">E-mail</th>
        <th scope="col">Cidade</th>
        <th scope="col">Ações</th>
      </tr>
    </thead>
    <tbody>
      @for (cliente of clientes; track cliente.id) {
        <tr>
          <th scope="row">{{ cliente.id }}</th>
          <td>{{ cliente.nome }}</td>
          <td>{{ cliente.email }}</td>
          <td>{{ cliente.cidade }}</td>
          <td>
            <button class="btn btn-primary" (click)="selecionarCliente(cliente)">Detalhes</button>
          </td>
        </tr>
      }
    </tbody>
  </table>
}

@if (clienteSelecionado != null) {
  {{ clienteSelecionado | json }}
  <button class="btn btn-secondary" (click)="limparCliente()">Fechar</button>
}
```

---

## 7. Rotas Filhas (*Child Routes*)

O Angular permite definir **rotas aninhadas**: uma rota pai que contém sub-rotas (filhas). O componente pai deve possuir um `<router-outlet>` próprio para renderizar os componentes filhos.

### 7.1 Configuração em `app-routing-module.ts`

```typescript
const routes: Routes = [
  { path: '',             redirectTo: '/home', pathMatch: 'full' },
  { path: 'home',         component: Home },
  { path: 'calculadora',  component: Calculadora },
  { path: 'cliente',      component: Cliente },
  { path: 'card-detalhes/:id', component: CardDetalhe },
  {
    path: 'tela-pai',
    component: TelaPai,
    children: [                                         // rotas filhas
      { path: 'tela-filho1', component: TelaFilho1 },
      { path: 'tela-filho2', component: TelaFilho2 }
    ]
  },
  { path: '**', component: PaginaNaoEncontrada }
];
```

| Rota                          | Componente   | Tipo         |
|-------------------------------|--------------|--------------|
| `/tela-pai`                   | `TelaPai`    | Pai          |
| `/tela-pai/tela-filho1`       | `TelaFilho1` | Filha        |
| `/tela-pai/tela-filho2`       | `TelaFilho2` | Filha        |

### 7.2 Componente `TelaPai` — Template (`tela-pai.html`)

O componente pai exibe um menu lateral com links para as rotas filhas e um `<router-outlet>` interno onde o componente filho será renderizado:

```html
<div class="row">
  <div class="col-md-3">
    <ul>
      <li><a routerLink="/tela-pai/tela-filho1">Tela Filho 1</a></li>
      <li><a routerLink="/tela-pai/tela-filho2">Tela Filho 2</a></li>
    </ul>
  </div>
  <div class="col-md-9">
    <router-outlet />   <!-- renderiza TelaFilho1 ou TelaFilho2 aqui -->
  </div>
</div>
```

> O `<router-outlet>` do componente pai é independente do `<router-outlet>` do `App` raiz. Cada nível de roteamento possui o seu próprio outlet.

### 7.3 Componentes Filhos

Gerados com o Angular CLI:

```bash
ng g c TelaFilho1
ng g c TelaFilho2
```

Os templates iniciais apenas confirmam que o roteamento funcionou:

```html
<!-- tela-filho1.html -->
<p>tela-filho1 works!</p>

<!-- tela-filho2.html -->
<p>tela-filho2 works!</p>
```

---

## 8. Declaração dos Novos Componentes no `AppModule`

```typescript
@NgModule({
  declarations: [
    App, MenuSuperior, Destaque, Cards,
    Home, Calculadora, Cliente, PaginaNaoEncontrada,
    CardDetalhe,
    TelaPai,     // novo
    TelaFilho1,  // novo
    TelaFilho2   // novo
  ],
  ...
})
export class AppModule { }
```

---

## 9. Atualização do `MenuSuperior`

O link para a `TelaPai` foi adicionado ao menu de navegação:

```html
<li class="nav-item">
  <a routerLink="tela-pai" routerLinkActive="active" class="nav-link">Tela Pai</a>
</li>
```

---

## 10. Resumo dos Conceitos

| Conceito                          | Descrição                                                                 |
|-----------------------------------|---------------------------------------------------------------------------|
| `interface`                       | Contrato TypeScript para tipagem de objetos                               |
| `ICliente \| null`                | União de tipos — objeto ou nulo                                           |
| `@if (condicao) { }`             | Nova sintaxe Angular 17+ para renderização condicional                    |
| `@for (x of lista; track x.id)`  | Nova sintaxe Angular 17+ para repetição de elementos                      |
| `track`                           | Identificador de rastreamento obrigatório no `@for`                       |
| `pipe json`                       | Serializa objeto para JSON no template (útil para debug)                  |
| Rotas filhas (`children`)         | Sub-rotas aninhadas dentro de uma rota pai                                |
| `<router-outlet>` no componente   | Outlet interno do componente pai para renderizar filhos                   |
| `routerLink` com caminho completo | Links de navegação usando o caminho absoluto da rota filha                |

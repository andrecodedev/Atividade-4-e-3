# Aula 7 — Front-End com Angular

**Data:** 30/03/2026  
**Disciplina:** Desenvolvimento Front-End  
**Projeto:** `Aula1` (Angular)

---

## 1. Visão Geral

Nesta aula foram aprofundadas as formas de **estilização dinâmica** de templates Angular com as diretivas `[ngStyle]` e `[ngClass]`, a estrutura de controle de fluxo `@switch` / `@case`, e a implementação de um **filtro por nome** no componente `Cliente`. A interface `ICliente` também foi atualizada com o campo `ativo`.

---

## 2. Atualização da Interface `ICliente`

O arquivo `src/app/interfaces/cliente.ts` recebeu o campo `ativo` para representar a situação do cliente:

```typescript
export interface ICliente {
    id: number;
    nome: string;
    email: string;
    cidade: string;
    ativo: boolean;
}
```

**Por que adicionar `ativo`?**

- Permite representar o estado do cliente (ativo ou inativo) com tipagem forte.
- Possibilita exibir visualmente a situação do cliente na tabela usando `@switch`.

---

## 3. Filtro por Nome — `filtroNome`

### 3.1 Classe (`cliente.ts`)

Foi adicionada a propriedade `filtroNome` ligada a um campo de texto no template via two-way binding:

```typescript
export class Cliente {
  mostrarTabela: boolean = true;
  filtroNome: string = '';
  clientes: ICliente[] = [
    { id: 1, nome: 'João',  email: 'joao@teste',  cidade: 'São Paulo', ativo: true  },
    { id: 2, nome: 'Maria', email: 'maria@teste', cidade: 'Sorocaba',  ativo: false },
    { id: 3, nome: 'Pedro', email: 'pedro@teste', cidade: 'Campinas',  ativo: true  },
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

### 3.2 Template (`cliente.html`) — campo de pesquisa

```html
<input type="text" class="form-control"
       placeholder="Digite o nome do cliente"
       [(ngModel)]="filtroNome">
```

O valor digitado é automaticamente sincronizado com `filtroNome` via `[(ngModel)]` (two-way binding). Esse valor é utilizado pela diretiva `[ngStyle]` para destacar linhas correspondentes na tabela.

---

## 4. Estilização Dinâmica com `[ngStyle]`

A diretiva `[ngStyle]` permite aplicar **estilos CSS inline** de forma condicional, com base em expressões do componente.

### Sintaxe

```html
<elemento [ngStyle]="{ 'propriedade-css': expressao }">
```

### Exemplo — destaque de linha por nome

```html
<td [ngStyle]="{'background-color':
    cliente.nome == filtroNome ? 'yellow' : ''
}">{{ cliente.nome }}</td>
```

**Como funciona:**

- Se `cliente.nome` for igual ao texto digitado em `filtroNome`, o fundo da célula fica amarelo.
- Caso contrário, nenhum estilo é aplicado (string vazia).

| `filtroNome`   | `cliente.nome` | Resultado                  |
|----------------|----------------|----------------------------|
| `'João'`       | `'João'`       | `background-color: yellow` |
| `'João'`       | `'Maria'`      | Nenhum estilo              |
| `''` (vazio)   | qualquer       | Nenhum estilo              |

> **Diferença entre `[ngStyle]` e `style`:**  
> `[ngStyle]` recebe um objeto JavaScript e avalia expressões dinâmicas. O atributo `style` estático aceita apenas strings fixas.

---

## 5. Classes CSS Dinâmicas com `[ngClass]`

A diretiva `[ngClass]` permite adicionar ou remover **classes CSS** condicionalmente, com base em um objeto de expressões booleanas.

### Sintaxe

```html
<elemento [ngClass]="{ 'classe': condicao }">
```

### Exemplo — colorir cidade por nome

```html
<td [ngClass]="{
    'sorocaba': cliente.cidade == 'Sorocaba',
    'campinas': cliente.cidade == 'Campinas'
}">{{ cliente.cidade }}</td>
```

**CSS correspondente (`cliente.css`):**

```css
.sorocaba {
    color: red;
}

.campinas {
    color: blue;
}
```

**Como funciona:**

- A classe `sorocaba` é aplicada somente quando `cliente.cidade == 'Sorocaba'`, colorindo o texto de vermelho.
- A classe `campinas` é aplicada somente quando `cliente.cidade == 'Campinas'`, colorindo o texto de azul.
- As classes são mutuamente exclusivas neste exemplo.

| Cidade       | Classe aplicada | Cor do texto |
|--------------|-----------------|--------------|
| `'Sorocaba'` | `sorocaba`      | Vermelho     |
| `'Campinas'` | `campinas`      | Azul         |
| `'São Paulo'`| nenhuma         | Padrão       |

**Comparação entre `[ngStyle]` e `[ngClass]`:**

| Diretiva    | O que faz                                    | Quando usar                                    |
|-------------|----------------------------------------------|------------------------------------------------|
| `[ngStyle]` | Aplica propriedades CSS inline diretamente   | Estilos calculados dinamicamente (ex.: cores de variáveis) |
| `[ngClass]` | Adiciona/remove classes CSS do elemento      | Estilos predefinidos em classes CSS            |

---

## 6. Controle de Fluxo `@switch` / `@case`

O Angular 17+ introduziu o bloco `@switch` como alternativa nativa à diretiva `[ngSwitch]`. Ele avalia uma expressão e renderiza o bloco correspondente ao valor encontrado.

### Sintaxe

```html
@switch (expressao) {
  @case (valor1) {
    <!-- conteúdo para valor1 -->
  }
  @case (valor2) {
    <!-- conteúdo para valor2 -->
  }
  @default {
    <!-- conteúdo padrão (opcional) -->
  }
}
```

### Exemplo — coluna "Situação" com badges Bootstrap

```html
<td>
  @switch (cliente.ativo) {
    @case (true) {
      <span class="badge text-bg-success">Ativo</span>
    }
    @case (false) {
      <span class="badge text-bg-danger">Inativo</span>
    }
  }
</td>
```

**Como funciona:**

- `@switch` avalia `cliente.ativo` (booleano).
- Quando `true`, exibe um badge verde com o texto "Ativo".
- Quando `false`, exibe um badge vermelho com o texto "Inativo".

**Comparação com a sintaxe antiga:**

| Sintaxe antiga (`[ngSwitch]`)                         | Nova sintaxe (`@switch`)              |
|-------------------------------------------------------|---------------------------------------|
| `<ng-container [ngSwitch]="cliente.ativo">`           | `@switch (cliente.ativo) { ... }`     |
| `<span *ngSwitchCase="true">`                         | `@case (true) { ... }`                |
| `<span *ngSwitchDefault>`                             | `@default { ... }`                    |
| Requer `CommonModule`                                 | Nativo, sem importação extra          |

---

## 7. Template Completo do `Cliente` (`cliente.html`)

```html
<input type="checkbox" [(ngModel)]="mostrarTabela" class="form-check-input" id="mostrarTabela">
<label class="form-check-label" for="mostrarTabela">Mostrar tabela</label>

<input type="text" class="form-control"
       placeholder="Digite o nome do cliente"
       [(ngModel)]="filtroNome">

@if (mostrarTabela) {
  <table class="table table-striped table-hover">
    <thead>
      <tr>
        <th scope="col">Id</th>
        <th scope="col">Nome</th>
        <th scope="col">E-mail</th>
        <th scope="col">Cidade</th>
        <th scope="col">Situação</th>
        <th scope="col">Ações</th>
      </tr>
    </thead>
    <tbody>
      @for (cliente of clientes; track cliente.id) {
        <tr>
          <th scope="row">{{ cliente.id }}</th>
          <td [ngStyle]="{'background-color':
              cliente.nome == filtroNome ? 'yellow' : ''
          }">{{ cliente.nome }}</td>
          <td>{{ cliente.email }}</td>
          <td [ngClass]="{
              'sorocaba': cliente.cidade == 'Sorocaba',
              'campinas': cliente.cidade == 'Campinas'
          }">{{ cliente.cidade }}</td>
          <td>
            @switch (cliente.ativo) {
              @case (true) {
                <span class="badge text-bg-success">Ativo</span>
              }
              @case (false) {
                <span class="badge text-bg-danger">Inativo</span>
              }
            }
          </td>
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

## 8. Resumo dos Conceitos Abordados

| Conceito                     | Sintaxe / Recurso                              | Descrição                                                    |
|------------------------------|------------------------------------------------|--------------------------------------------------------------|
| Campo `ativo` na interface   | `ativo: boolean`                               | Representa a situação do cliente com tipagem forte           |
| Filtro por nome              | `filtroNome` + `[(ngModel)]`                   | Two-way binding para sincronizar campo de texto com a classe |
| Estilo inline dinâmico       | `[ngStyle]="{ 'prop': expressao }"`            | Aplica propriedades CSS calculadas em tempo de execução      |
| Classes CSS condicionais     | `[ngClass]="{ 'classe': condicao }"`           | Adiciona/remove classes com base em expressões booleanas     |
| Controle de fluxo switch     | `@switch` / `@case` / `@default`               | Renderiza blocos diferentes conforme o valor de uma expressão|
| Badge Bootstrap              | `<span class="badge text-bg-success">`         | Componente visual para indicar status/situação               |

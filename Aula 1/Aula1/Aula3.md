# Aula 3 — Front-End com Angular

**Data:** 10/03/2026  
**Disciplina:** Desenvolvimento Front-End  
**Projeto:** `Aula1` (Angular)

---

## 1. Visão Geral

Nesta aula o foco foi a implementação dos **data bindings do Angular** e a criação de rotas com **parâmetros dinâmicos**. Foram implementados o componente `Calculadora` e o novo componente `CardDetalhe`, além da importação do `FormsModule` para habilitar o `ngModel`.

---

## 2. FormsModule

Para utilizar a diretiva `[(ngModel)]` nos templates, é necessário importar o `FormsModule` no `AppModule`:

```typescript
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    NgbCarouselModule,
    FormsModule   // novo
  ],
  ...
})
export class AppModule { }
```

> Sem o `FormsModule` o Angular lança erro ao encontrar `ngModel` nos templates.

---

## 3. Data Bindings do Angular

O Angular oferece quatro formas de ligação entre o template HTML e a classe do componente:

| Tipo                    | Sintaxe              | Direção                        | Exemplo                         |
|-------------------------|----------------------|--------------------------------|---------------------------------|
| Interpolação            | `{{ expressao }}`    | Componente → Template          | `{{ resultado }}`               |
| Property Binding        | `[propriedade]`      | Componente → Template          | `[src]="urlImagem"`             |
| Event Binding           | `(evento)`           | Template → Componente          | `(click)="calcular()"`          |
| Two-way Binding         | `[(ngModel)]`        | Componente ↔ Template          | `[(ngModel)]="num1"`            |

### 3.1 Interpolação — `{{ }}`

Exibe o valor de uma propriedade do componente diretamente no HTML:

```html
<p>Resultado: {{ resultado }}</p>
<p>ID: {{ id }}</p>
```

### 3.2 Property Binding — `[propriedade]`

Liga uma propriedade do DOM a um valor do componente. Diferente da interpolação, permite passar qualquer tipo de valor (não apenas string):

```html
<img [src]="urlImagem">
```

### 3.3 Event Binding — `(evento)`

Liga um evento do DOM (como `click`) a um método do componente:

```html
<button class="btn btn-primary" (click)="calcular()">Calcular</button>
<button class="btn btn-primary" (click)="botaoMsg()">Mensagem</button>
```

### 3.4 Two-way Binding — `[(ngModel)]`

Combina property binding e event binding em uma única diretiva: atualiza o template quando o componente muda, e atualiza o componente quando o usuário interage com o campo:

```html
<input type="number" class="form-control" [(ngModel)]="num1" />
<select class="form-control" [(ngModel)]="operacao">...</select>
```

> A sintaxe `[( )]` é chamada de *banana in a box* — o colchete é o property binding e o parêntese é o event binding.

---

## 4. Componente `Calculadora` — Implementação

### 4.1 Classe (`calculadora.ts`)

```typescript
export class Calculadora {
  num1: number = 0;
  num2: number = 0;
  resultado: number = 0;
  operacao: string = 'soma';

  calcular() {
    switch (this.operacao) {
      case 'soma':        this.resultado = this.num1 + this.num2; break;
      case 'subtracao':   this.resultado = this.num1 - this.num2; break;
      case 'multiplicacao': this.resultado = this.num1 * this.num2; break;
      case 'divisao':     this.resultado = this.num1 / this.num2; break;
    }
  }
}
```

### 4.2 Template (`calculadora.html`)

```html
<label class="form-label">Num 1</label>
<input type="number" class="form-control" [(ngModel)]="num1" />

<label class="form-label">Num 2</label>
<input type="number" class="form-control" [(ngModel)]="num2" />

<select class="form-control" [(ngModel)]="operacao">
    <option value="soma">Soma</option>
    <option value="subtracao">Subtração</option>
    <option value="multiplicacao">Multiplicação</option>
    <option value="divisao">Divisão</option>
</select>

<button class="btn btn-primary" (click)="calcular()">Calcular</button>
<p>Resultado: {{ resultado }}</p>
```

**Conceitos demonstrados:** `[(ngModel)]` em `<input>` e `<select>`, `(click)` para acionar o cálculo, `{{ resultado }}` para exibir o resultado.

---

## 5. Rota com Parâmetro Dinâmico

### 5.1 Definição da rota

Em `app-routing-module.ts` foi adicionada uma rota com parâmetro `:id`:

```typescript
const routes: Routes = [
  { path: '',                  redirectTo: '/home', pathMatch: 'full' },
  { path: 'home',              component: Home },
  { path: 'calculadora',       component: Calculadora },
  { path: 'cliente',           component: Cliente },
  { path: 'card-detalhes/:id', component: CardDetalhe },  // novo — rota com parâmetro
  { path: '**',                component: PaginaNaoEncontrada }
];
```

O segmento `:id` é um **parâmetro de rota** que pode receber qualquer valor numérico ou string na URL (ex.: `/card-detalhes/1`, `/card-detalhes/2`).

### 5.2 Links nos cards

O componente `Cards` foi atualizado para navegar para a rota parametrizada:

```html
<a routerLink="/card-detalhes/1" class="btn btn-primary">Go somewhere</a>
<a routerLink="/card-detalhes/2" class="btn btn-primary">Go somewhere</a>
<a routerLink="/card-detalhes/3" class="btn btn-primary">Go somewhere</a>
```

---

## 6. Componente `CardDetalhe`

### 6.1 Classe (`card-detalhe.ts`)

```typescript
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export class CardDetalhe implements OnInit {
  id: number = 0;
  urlImagem = 'https://facens.br/wp-content/uploads/2026/01/logo_unifacens_2026_norender-1.png';

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    if (this.route.snapshot.paramMap.get('id') != null) {
      this.id = parseInt(this.route.snapshot.paramMap.get('id')!);
    }
  }

  botaoMsg() {
    alert('Botão clicado!');
  }
}
```

### 6.2 Template (`card-detalhe.html`)

```html
<img [src]="urlImagem">
<p>card-detalhe works!</p>
<p>ID: {{ id }}</p>
<input type="number" class="form-control" [(ngModel)]="id" />
<button class="btn btn-primary" (click)="botaoMsg()">Mensagem</button>
```

### 6.3 Declaração no `AppModule`

```typescript
declarations: [
  ...
  CardDetalhe   // novo
]
```

---

## 7. Ciclo de Vida — `OnInit`

O Angular fornece **lifecycle hooks** que permitem executar código em momentos específicos do ciclo de vida de um componente. O `ngOnInit` é o mais utilizado:

| Hook           | Interface      | Quando é chamado                                      |
|----------------|----------------|-------------------------------------------------------|
| `ngOnInit()`   | `OnInit`       | Uma vez, após a inicialização das propriedades do componente |
| `ngOnDestroy()`| `OnDestroy`    | Antes do componente ser destruído                     |

No `CardDetalhe`, o `ngOnInit` é usado para ler o parâmetro `:id` da URL assim que o componente é carregado.

---

## 8. `ActivatedRoute` — Leitura de Parâmetros de Rota

O serviço `ActivatedRoute` (injetado no construtor) fornece informações sobre a rota ativa. Para leitura **estática** (snapshot) do parâmetro:

```typescript
// Lê o parâmetro ':id' da URL atual
this.route.snapshot.paramMap.get('id')
```

| Propriedade / Método              | Descrição                                              |
|-----------------------------------|--------------------------------------------------------|
| `snapshot`                        | Estado atual da rota (não reativo)                     |
| `paramMap.get('nome')`            | Retorna o valor do parâmetro como `string \| null`     |
| `parseInt(...)`                   | Converte a string para número inteiro                  |

---

## 9. Conceitos Abordados

| Conceito                    | Descrição                                                                   |
|-----------------------------|-----------------------------------------------------------------------------|
| `{{ }}`                     | Interpolação — exibe valores do componente no template                      |
| `[propriedade]`             | Property binding — liga atributo HTML a uma propriedade do componente       |
| `(evento)`                  | Event binding — liga evento DOM a um método do componente                   |
| `[(ngModel)]`               | Two-way binding — sincroniza valor entre componente e campo do formulário   |
| `FormsModule`               | Módulo necessário para habilitar `ngModel`                                  |
| `ngOnInit`                  | Lifecycle hook executado após a inicialização do componente                 |
| `ActivatedRoute`            | Serviço para acessar parâmetros e dados da rota ativa                       |
| Rota com parâmetro `/:id`   | Define segmentos dinâmicos na URL acessíveis via `ActivatedRoute`           |

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Calculadora } from './calculadora/calculadora';
import { Cliente } from './cliente/cliente';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';
import { CardDetalhe } from './card-detalhe/card-detalhe';
import { TelaPai } from './tela-pai/tela-pai';
import { TelaFilho1 } from './tela-filho1/tela-filho1';
import { TelaFilho2 } from './tela-filho2/tela-filho2';
import { Aluno } from './aluno/aluno';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'calculadora', component: Calculadora },
  { path: 'cliente', component: Cliente },
  { path: 'card-detalhes/:id', component: CardDetalhe },
  {
    path: 'tela-pai', component: TelaPai, children: [
      { path: 'tela-filho1', component: TelaFilho1 },
      { path: 'tela-filho2', component: TelaFilho2 }
    ]
  },
  { path: 'aluno', component: Aluno },
  { path: '**', component: PaginaNaoEncontrada }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

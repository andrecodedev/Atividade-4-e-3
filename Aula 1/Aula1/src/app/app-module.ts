import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MenuSuperior } from './menu-superior/menu-superior';
import { Destaque } from './destaque/destaque';
import { Cards } from './cards/cards';
import { NgbCarouselModule, NgbModule, NgbToastModule } from '@ng-bootstrap/ng-bootstrap';
import { Home } from './home/home';
import { Calculadora } from './calculadora/calculadora';
import { Cliente } from './cliente/cliente';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';
import { CardDetalhe } from './card-detalhe/card-detalhe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TelaPai } from './tela-pai/tela-pai';
import { TelaFilho1 } from './tela-filho1/tela-filho1';
import { TelaFilho2 } from './tela-filho2/tela-filho2';
import { Aluno } from './aluno/aluno';
import { AlunoDetalhe } from './aluno/aluno-detalhe/aluno-detalhe';
import { ToastsContainer } from './services/toast-container';
import { NgTemplateOutlet } from '@angular/common';

@NgModule({
  declarations: [
    App,
    MenuSuperior,
    Destaque,
    Cards,
    Home,
    Calculadora,
    Cliente,
    PaginaNaoEncontrada,
    CardDetalhe,
    TelaPai,
    TelaFilho1,
    TelaFilho2,
    Aluno,
    AlunoDetalhe,
    ToastsContainer
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    NgbCarouselModule,
    FormsModule,
    ReactiveFormsModule,
    NgbToastModule, NgTemplateOutlet
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }

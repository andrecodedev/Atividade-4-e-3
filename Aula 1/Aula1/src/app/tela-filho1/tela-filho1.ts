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

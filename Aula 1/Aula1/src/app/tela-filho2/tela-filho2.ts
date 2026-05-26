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

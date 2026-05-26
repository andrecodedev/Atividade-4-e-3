import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-card-detalhe',
  standalone: false,
  templateUrl: './card-detalhe.html',
  styleUrl: './card-detalhe.css',
})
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

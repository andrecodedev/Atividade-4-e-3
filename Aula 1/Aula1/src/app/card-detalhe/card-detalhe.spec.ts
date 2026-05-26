import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardDetalhe } from './card-detalhe';

describe('CardDetalhe', () => {
  let component: CardDetalhe;
  let fixture: ComponentFixture<CardDetalhe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CardDetalhe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardDetalhe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

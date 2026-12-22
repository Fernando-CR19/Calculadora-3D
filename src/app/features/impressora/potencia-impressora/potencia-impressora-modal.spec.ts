import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PotenciaImpressoraModal } from './potencia-impressora-modal';

describe('PotenciaImpressoraModal', () => {
  let component: PotenciaImpressoraModal;
  let fixture: ComponentFixture<PotenciaImpressoraModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PotenciaImpressoraModal],
    }).compileComponents();

    fixture = TestBed.createComponent(PotenciaImpressoraModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PotenciaImpressora } from './potencia-impressora';

describe('PotenciaImpressora', () => {
  let component: PotenciaImpressora;
  let fixture: ComponentFixture<PotenciaImpressora>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PotenciaImpressora],
    }).compileComponents();

    fixture = TestBed.createComponent(PotenciaImpressora);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

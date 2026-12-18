import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Impressora } from './impressora';

describe('Impressora', () => {
  let component: Impressora;
  let fixture: ComponentFixture<Impressora>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Impressora],
    }).compileComponents();

    fixture = TestBed.createComponent(Impressora);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

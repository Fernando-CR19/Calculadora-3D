import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Acabamento } from './acabamento';

describe('Acabamento', () => {
  let component: Acabamento;
  let fixture: ComponentFixture<Acabamento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Acabamento],
    }).compileComponents();

    fixture = TestBed.createComponent(Acabamento);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

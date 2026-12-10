import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Filamento } from './filamento';

describe('Filamento', () => {
  let component: Filamento;
  let fixture: ComponentFixture<Filamento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filamento],
    }).compileComponents();

    fixture = TestBed.createComponent(Filamento);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

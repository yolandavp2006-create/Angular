import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstrellaValoracion } from './estrella-valoracion';

describe('EstrellaValoracion', () => {
  let component: EstrellaValoracion;
  let fixture: ComponentFixture<EstrellaValoracion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstrellaValoracion],
    }).compileComponents();

    fixture = TestBed.createComponent(EstrellaValoracion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

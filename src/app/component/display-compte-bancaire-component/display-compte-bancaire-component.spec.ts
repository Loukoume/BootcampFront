import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayCompteBancaireComponent } from './display-compte-bancaire-component';

describe('DisplayCompteBancaireComponent', () => {
  let component: DisplayCompteBancaireComponent;
  let fixture: ComponentFixture<DisplayCompteBancaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayCompteBancaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayCompteBancaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

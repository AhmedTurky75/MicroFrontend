import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testtwo } from './testtwo';

describe('Testtwo', () => {
  let component: Testtwo;
  let fixture: ComponentFixture<Testtwo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testtwo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Testtwo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

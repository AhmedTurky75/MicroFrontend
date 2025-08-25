import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testone } from './testone';

describe('Testone', () => {
  let component: Testone;
  let fixture: ComponentFixture<Testone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Testone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

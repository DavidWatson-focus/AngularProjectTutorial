import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgStyle } from './eg-style';

describe('EgStyle', () => {
  let component: EgStyle;
  let fixture: ComponentFixture<EgStyle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EgStyle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EgStyle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

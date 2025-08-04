import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExSwitch } from './ex-switch';

describe('ExSwitch', () => {
  let component: ExSwitch;
  let fixture: ComponentFixture<ExSwitch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExSwitch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExSwitch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

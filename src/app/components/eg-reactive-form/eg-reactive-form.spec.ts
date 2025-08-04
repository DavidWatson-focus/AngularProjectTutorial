import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgReactiveForm } from './eg-reactive-form';

describe('EgReactiveForm', () => {
  let component: EgReactiveForm;
  let fixture: ComponentFixture<EgReactiveForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EgReactiveForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EgReactiveForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

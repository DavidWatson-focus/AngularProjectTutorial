import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsEg } from './rxjs-eg';

describe('RxjsEg', () => {
  let component: RxjsEg;
  let fixture: ComponentFixture<RxjsEg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsEg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RxjsEg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

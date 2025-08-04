import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceEg } from './service-eg';

describe('ServiceEg', () => {
  let component: ServiceEg;
  let fixture: ComponentFixture<ServiceEg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceEg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceEg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

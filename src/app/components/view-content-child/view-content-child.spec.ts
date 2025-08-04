import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewContentChild } from './view-content-child';

describe('ViewContentChild', () => {
  let component: ViewContentChild;
  let fixture: ComponentFixture<ViewContentChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewContentChild]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewContentChild);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

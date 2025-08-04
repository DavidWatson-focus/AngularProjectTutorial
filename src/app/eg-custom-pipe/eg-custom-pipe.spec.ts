import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgCustomPipe } from './eg-custom-pipe';

describe('EgCustomPipe', () => {
  let component: EgCustomPipe;
  let fixture: ComponentFixture<EgCustomPipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EgCustomPipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EgCustomPipe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

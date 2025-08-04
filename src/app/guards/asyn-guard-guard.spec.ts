import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { asynGuardGuard } from './asyn-guard-guard';

describe('asynGuardGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => asynGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});

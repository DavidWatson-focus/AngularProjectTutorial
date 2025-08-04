import { CanMatchFn } from '@angular/router';

export const asynGuardGuard: CanMatchFn = (route, segments) => {
  return true;
};

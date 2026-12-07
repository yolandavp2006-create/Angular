import { CanActivateFn } from '@angular/router';

export const billeteGuard: CanActivateFn = (route, state) => {
  return true;
};

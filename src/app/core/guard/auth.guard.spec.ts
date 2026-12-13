import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  const route = { data: { expectedRole: ['RIGHT_ADMIN'] } } as unknown as ActivatedRouteSnapshot;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    guard = TestBed.inject(AuthGuard);
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  });

  afterEach(() => localStorage.clear());

  function login(roles: string): void {
    localStorage.setItem('auth-roles', roles);
    localStorage.setItem('jwt-time', Date.now().toString());
  }

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should allow a user who has the expected right', () => {
    login('RIGHT_USER,RIGHT_ADMIN');
    expect(guard.canActivate(route)).toBe(true);
  });

  it('should send a user without the expected right to the login page', () => {
    login('RIGHT_USER');
    expect(guard.canActivate(route)).toBe(false);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should refuse a user who is not logged in', () => {
    expect(guard.canActivate(route)).toBe(false);
  });
});

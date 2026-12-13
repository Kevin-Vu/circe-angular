import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: '**', children: [] }]),
        provideTranslateService()
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should store the rights returned by the backend', () => {
    component.loginForm.setValue({ username: 'admin', password: 'admin' });
    component.login();

    TestBed.inject(HttpTestingController)
      .expectOne(req => req.url.endsWith('/api/sign-in'))
      .flush({ token: 'jwt', login: 'admin', rights: ['RIGHT_ADMIN', 'RIGHT_USER'], type: 'Bearer' });

    expect(localStorage.getItem('auth-roles')).toBe('RIGHT_ADMIN,RIGHT_USER');
    localStorage.clear();
  });

  it('should reject a username containing a space', () => {
    component.loginForm.setValue({ username: 'ad min', password: 'admin' });
    expect(component.loginForm.valid).toBe(false);
  });
});

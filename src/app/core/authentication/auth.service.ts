import { Injectable, inject } from '@angular/core';
import {Observable} from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';

const httpOptions = {
  headers: new HttpHeaders({'Content-Type': 'application/json'})
};

export interface SignInResponse {
  token: string;
  login: string;
  rights: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  login(loginV: string, passwordV: string): Observable<SignInResponse> {
    return this.http.post<SignInResponse>(environment.BACKEND_URL + '/api/sign-in', {
      login: loginV,
      password: passwordV
    }, httpOptions);
  }

}

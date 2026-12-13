import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Client } from 'src/app/shared/interfaces/client';


@Injectable({
  providedIn: 'root'
})
export class AuthJSessionIdService {
  private http = inject(HttpClient);

  /**
   * Login
   * @param codeClient : client code
   * @param password : password
   */
  login(codeClient: string, password: string): Observable<Client> {

    const params = new HttpParams()
                        .set('username', codeClient)
                        .set('password', password);
    return this.http.post<Client>(environment.BACKEND_URL + '/api/login', params);
  }

  /**
   * Logout
   */
  logout(): Observable<unknown> {
    return this.http.post<unknown>(environment.BACKEND_URL + '/api/logout', null);
  }

}

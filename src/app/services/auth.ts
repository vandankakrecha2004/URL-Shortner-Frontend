import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);

  signup(data: any) {
    return this.http.post(`${environment.apiUrl}/auth/signup`, data);
  }

  login(data: any) {
    return this.http.post(`${environment.apiUrl}/auth/login`, data);
  }

  saveTokens(response: any) {
    localStorage.setItem('accessToken', response.accessToken);

    localStorage.setItem('refreshToken', response.refreshToken);
  }

  getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn() {
    return !!this.getAccessToken();
  }
}

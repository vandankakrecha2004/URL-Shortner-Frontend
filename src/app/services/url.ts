import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Url {
  private http = inject(HttpClient);

  create(data: any) {
    return this.http.post(`${environment.apiUrl}/urls`, data);
  }

  getAll(page = 1, limit = 10) {
    return this.http.get(`${environment.apiUrl}/urls?page=${page}&limit=${limit}`);
  }

  delete(id: string) {
    return this.http.delete(`${environment.apiUrl}/urls/${id}`);
  }
}

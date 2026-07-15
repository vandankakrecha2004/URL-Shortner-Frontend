import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Analytics {
  private http = inject(HttpClient);

  getStats(id: string) {
    return this.http.get(`${environment.apiUrl}/urls/${id}/stats?bucket=day`);
  }

  getReferrers(id: string) {
    return this.http.get(`${environment.apiUrl}/urls/${id}/referrers`);
  }
}

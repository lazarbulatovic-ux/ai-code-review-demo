import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DataService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getData<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(this.apiUrl + '/' + endpoint);
  }

  postData<T>(endpoint: string, payload: unknown): Observable<T> {
    return this.http.post<T>(this.apiUrl + '/' + endpoint, payload);
  }

  deleteData(endpoint: string, id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + endpoint + '/' + id);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8080/pizzaria';
  
  constructor(
    private http: HttpClient
  ) { }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/usuarios`);
  }

  createUser(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios`, user);
  }

  login(dadosLogin: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios/login`, dadosLogin);
  }
  
}

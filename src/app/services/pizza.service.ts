import { HttpClient } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { PizzaStateService } from './pizza-state.service';

@Injectable({
  providedIn: 'root'
})
export class PizzaService {

  private apiUrl = 'http://localhost:8080/pizzaria';

  constructor(
    private http: HttpClient,
    private injector: Injector
  ) { }

  private get pizzaStateService(): PizzaStateService {
    return this.injector.get(PizzaStateService); // 👈 resolve dinamicamente
  }

  getPizzas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}`);
  }

  getPizzaById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/pizza/${id}`);
  }

  createPizza(pizza: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, pizza).pipe(
      tap(() => this.pizzaStateService.refresh())
    );
  }

  updatePizza(id: number, pizza: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/pizza/${id}`, pizza).pipe(
      tap(() => this.pizzaStateService.refresh())
    );
  }

  deletePizza(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pizza/${id}`).pipe(
      tap(() => this.pizzaStateService.refresh())
    );
  } 

}

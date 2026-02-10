import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PizzaService } from './pizza.service';

@Injectable({
  providedIn: 'root'
})
export class PizzaStateService {

  private _listaPizza = new BehaviorSubject<any[]>([]);
  public listaPizza$ = this._listaPizza.asObservable();

  constructor(private pizzaService: PizzaService) {}

  refresh(): void {
    this.pizzaService.getPizzas().subscribe(pizzas => {
      this._listaPizza.next(pizzas);
    });
  }
  
}


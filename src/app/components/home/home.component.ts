import { Component } from '@angular/core';
import { PizzaStateService } from 'src/app/services/pizza-state.service';
import { PizzaService } from 'src/app/services/pizza.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  title = 'top-pizzas';
  
    pizzaList: any[] = [];
  
    constructor(
      private service: PizzaService,
      private pizzaStateService: PizzaStateService
    ) { }
  
    ngOnInit(): void {
      this.pizzaStateService.refresh(); // inicializa
      this.pizzaStateService.listaPizza$.subscribe((list: any) => this.pizzaList = list);
    }

}

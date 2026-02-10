import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTable } from '@angular/material/table';
import { ModalCreateComponent } from '../pizza-create/pizza-create.component';
import { PizzaService } from 'src/app/services/pizza.service';
import { PizzaStateService } from 'src/app/services/pizza-state.service';


@Component({
  selector: 'dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  displayedColumns: string[] = ['image', 'nome', 'descricao', 'tamanho', 'tipo', 'preco', 'acoes'];
  dataSource: any[] = [];

  @ViewChild(MatTable) table!: MatTable<any>;

  constructor(
    private dialog: MatDialog,
    private pizzaStateService: PizzaStateService,
    private pizzaService: PizzaService,
  ) { }

  ngOnInit(): void {
    this.pizzaStateService.refresh(); // inicializa
    this.pizzaStateService.listaPizza$.subscribe((list: any) => this.dataSource = list);
  }

  createPizza(): void {
    this.dialog.open(ModalCreateComponent, { width: '500px' })
      .afterClosed().subscribe(pizza => {
        if (pizza) {
          this.pizzaService.createPizza(pizza).subscribe();
        }
      });
  }

  editarPizza(pizza: any): void {
    this.dialog.open(ModalCreateComponent, { data: pizza, width: '500px' })
      .afterClosed().subscribe(pizza => {
        if (pizza) {
          this.pizzaService.updatePizza(pizza.id, pizza).subscribe();
        }
      });
  }

  excluirPizza(pizza: any): void {
    console.log('element: ', pizza);
    if (confirm('Deseja excluir?')) {
      this.pizzaService.deletePizza(pizza.id).subscribe(res => console.log('excluir: ', res));
    }
  }

}

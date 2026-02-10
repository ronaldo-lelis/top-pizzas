import { Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ModalCreateComponent } from '../pizza-create/pizza-create.component';
import { LoginComponent } from '../login/login.component';
import { Router } from '@angular/router';
import { UserCreateComponent } from '../user-create/user-create.component';

@Component({
  selector: 'navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {

  admin: boolean = false;
  user: boolean = false;

  @Output() createPizza = new EventEmitter<any>();

  constructor(
    public dialog: MatDialog,
    private router: Router
  ) { }  

  openLogin() {
    this.dialog.open(LoginComponent, { width: '400px' })
      .afterClosed().subscribe(res => {
        console.log('res: ', res);
        this.admin = res === 'gestor';
        this.user = res === 'user';
      });
  }

  dashboard() {
    this.router.navigate(['dashboard']);
  }

  createUser() {
    this.dialog.open(UserCreateComponent, { width: '400px'})
      .afterClosed().subscribe(user => {
        console.log('user: ', user);        
      });
  }

}

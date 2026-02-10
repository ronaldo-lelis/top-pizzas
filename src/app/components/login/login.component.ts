import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { PizzaService } from 'src/app/services/pizza.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  form = this.formBuilder.group({
    email: [''],
    password: ['']
  });
  mensagem: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    public dialogRef: MatDialogRef<LoginComponent>,
  ) { }

  ngOnInit(): void { }

  login() {
    this.userService.login(this.form.value).subscribe({
      next: (login) => {
        console.log('login: ', login);
        this.dialogRef.close(login.role);
      }, error: (err) => {
        this.mensagem = err.error;
      }
    });
  }

}

import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { UserService } from '../services/user.service';

export const authGuard: CanActivateFn = (route, state) => {

  let userLogin: any = null;
  const userService = inject(UserService);
  userService.getUsers().subscribe(user => console.log('user: ', user));
  const access = route.data['access'];

  
  console.log('access: ', access); 

  return true;
};

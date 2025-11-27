import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  users: User[] = [
    { username: 'admin', password: '123', roles: ['ADMIN'] },
    { username: 'kais', password: '123', roles: ['USER'] }
  ];

  public loggedUser!: string;
  public isloggedIn: boolean = false;
  public roles!: string[];

  constructor(private router: Router) {}

  SignIn(user: User): boolean {
    let validUser = false;

    this.users.forEach((curUser) => {
      if (user.username === curUser.username && user.password === curUser.password) {
        validUser = true;
        this.loggedUser = curUser.username;
        this.roles = curUser.roles;
        this.isloggedIn = true;

        localStorage.setItem('loggedUser', this.loggedUser);
        localStorage.setItem('isloggedIn', 'true');
      }
    });

    return validUser;
  }

  isAdmin(): boolean {
    return this.roles?.includes('ADMIN') ?? false;
  }

  logout() {
    this.isloggedIn = false;
    this.loggedUser = '';
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  setLoggedUserFromLocalStorage(login: string) {
    this.loggedUser = login;
    this.isloggedIn = true;

    this.getUserRoles(login);
  }

  getUserRoles(username: string) {
    const user = this.users.find(u => u.username === username);
    this.roles = user?.roles ?? [];
  }
}

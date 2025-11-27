import { Component } from '@angular/core';
import { Router } from '@angular/router';


import { FormsModule } from '@angular/forms';
import { User } from '../models/user';
import { AuthService } from '../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html'

})
export class LoginComponent {

  user = new User();
  erreur = 0;

  constructor(private authService: AuthService, private router: Router) {}

  onLoggedin() {
    let ok = this.authService.SignIn(this.user);

    if (ok) {
      this.router.navigate(['/']);
    } else {
      this.erreur = 1;
    }
  }
}

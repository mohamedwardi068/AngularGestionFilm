import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';   // ← required for *ngIf, *ngFor
import { FormsModule } from '@angular/forms';     // ← required for ngModel
import { AuthService } from './services/auth';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    CommonModule,   // ← FIXED
    FormsModule     // ← FIXED
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion-film');

  constructor(public authService: AuthService) {}

  onLogout() {
    this.authService.logout();
  }
}

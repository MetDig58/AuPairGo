import { CommonModule } from '@angular/common';
import type { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonInput,
  IonCard,
  IonCardContent,
  IonCheckbox,
  IonButton,
  IonIcon,
  IonHeader,
  IonButtons,
  IonToolbar,
  IonBackButton,
  IonRouterLink,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';

import { AuthService } from '../auth/authService';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonToolbar,
    IonButtons,
    IonHeader,
    IonIcon,
    IonButton,
    IonCardContent,
    IonContent,
    CommonModule,
    FormsModule,
    IonInput,
    IonCard,
    IonCheckbox,
    IonRouterLink,
    RouterLink,
  ],
})
export class LoginPage {
  showPassword: boolean = false;
  email = '';
  password = '';
  message = '';
  isLoading = false;

  private readonly authService = inject(AuthService);

  constructor() {
    addIcons({ eyeOutline, eyeOffOutline });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  login(): void {
    this.message = '';
    this.isLoading = true;

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        this.message = 'Login successful';
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.message =
          error.status === 401 ? 'Invalid email or password.' : 'Login request failed. Check the API connection.';
      },
    });
  }
}

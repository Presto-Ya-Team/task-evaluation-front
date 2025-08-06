import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-not-found',
  imports: [CommonModule, RouterModule],
  template: `
    <div class="not-found">
      <h1>404 - Página no encontrada</h1>
      <p>Lo sentimos, la página que estás buscando no existe.</p>
      <a routerLink="/" class="go-home">Volver al inicio</a>
    </div>
  `,
  styles: [`
    .not-found {
      text-align: center;
      margin-top: 100px;
      font-family: 'Poppins', sans-serif;
      color: #1f2937;
    }

    .not-found h1 {
      font-size: 48px;
      margin-bottom: 20px;
    }

    .not-found p {
      font-size: 18px;
      color: #6b7280;
    }

    .go-home {
      display: inline-block;
      margin-top: 30px;
      padding: 12px 24px;
      background-color: #3b82f6;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 500;
      transition: background-color 0.3s ease;
    }

    .go-home:hover {
      background-color: #2563eb;
    }
  `]
})
export class NotFoundComponent {}

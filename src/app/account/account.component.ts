import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

interface Me {
  displayName: string;
  email: string;
}

@Component({
  selector: 'app-account',
  standalone: true,
  template: `
    <header class="bar">
      <strong class="brand">Kilobank</strong>
      <button type="button" (click)="signOut()">Sign out</button>
    </header>
    <main class="content">
      @if (me(); as m) {
        <h1>Hello, {{ m.displayName }}</h1>
        <p class="muted">{{ m.email }}</p>
        <p>Your cards will appear here.</p>
      } @else if (failed()) {
        <p>We couldn't load your profile. Reload the page to try again.</p>
      } @else {
        <p class="muted">Loading your account…</p>
      }
    </main>
  `,
  styles: `
    .bar { display: flex; justify-content: space-between; align-items: center;
           padding: 1rem 2rem; background: var(--green-deep); color: var(--paper); }
    .brand { font-family: var(--font-display); font-size: 1.25rem; }
    .bar button { font: inherit; color: var(--paper); background: none;
                  border: 1px solid var(--brass); border-radius: 4px; padding: 0.375rem 0.875rem; cursor: pointer; }
    .content { max-width: 48rem; margin: 0 auto; padding: 2rem; }
    h1 { font-family: var(--font-display); }
    .muted { color: var(--muted); }
  `,
})
export class AccountComponent {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private router = inject(Router);

  readonly me = signal<Me | null>(null);
  readonly failed = signal(false);

  constructor() {
    this.http.get<Me>('/api/me').subscribe({
      next: m => this.me.set(m),
      error: () => this.failed.set(true),
    });
  }

  signOut(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}

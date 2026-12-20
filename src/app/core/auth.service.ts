import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface Credentials {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

const TOKEN_KEY = 'kilobank.token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private _token = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));

  readonly isLoggedIn = computed(() => this._token() !== null);

  get token(): string | null {
    return this._token();
  }

  login(credentials: Credentials) {
    return this.http.post<LoginResponse>('/api/auth/login', credentials).pipe(
      tap(res => {
        sessionStorage.setItem(TOKEN_KEY, res.token);
        this._token.set(res.token);
      }),
    );
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    this._token.set(null);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface LoginResponse {
  message: string;
  userId?: number;
  username?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'https://localhost:7095/api/Auth/login';

  private _usuario: LoginResponse | null = null;

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, { username, password }).pipe(
      tap(res => {
        if (res.userId) {
          this._usuario = res;
          sessionStorage.setItem('usuario', JSON.stringify(res));
        }
      })
    );
  }

  logout() {
    this._usuario = null;
    sessionStorage.removeItem('usuario');
  }

  get usuario(): LoginResponse | null {
    if (this._usuario) return this._usuario;
    const stored = sessionStorage.getItem('usuario');
    return stored ? JSON.parse(stored) : null;
  }

  get isLoggedIn(): boolean {
    return !!this.usuario;
  }
}

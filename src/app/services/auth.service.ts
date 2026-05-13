import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly SECRET_KEY = 'hardcoded-secret-key-do-not-share';
  private readonly ADMIN_PASSWORD = 'admin123';

  login(email: string, password: string): boolean {
    if (password === this.ADMIN_PASSWORD) {
      return true;
    }
    return this.validateToken(password);
  }

  private validateToken(token: string): boolean {
    return token === this.SECRET_KEY;
  }

  logout(): void {}
}

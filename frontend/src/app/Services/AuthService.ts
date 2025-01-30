import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { environment } from '../environments/environment';
import { User } from '../Models/User';
import { Employee } from '../Models/Employee';



@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private redirectUrl: string | null = null;
  private authToken: string | null = null;
  

  private readonly TOKEN_KEY = 'access_token';
  private readonly USER_DATA_KEY = 'USER_Data';
  private readonly SESSION_EXPIRY_KEY = 'sessionExpiryData';
  private readonly SESSION_DURATION = 5 * 24 * 60 * 60 * 1000;

  apiURLUserRegister = environment.apiUrl + 'users_file/user-registration';
  apiURLUsers: string = 'https://localhost:7146/api';
  isAuthenticated: boolean = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // User registration methods
  createUser(user: any): Observable<Employee> {
    return this.http.post<Employee>(`${this.apiURLUsers}/Auth/register`, user);
  }

  // Login methods
  loginUser(form: any): void {
    this.http.post<string>(`${this.apiURLUsers}/Auth/login`, form).subscribe({
      next: (token) => {
        this.setUserSession(token);
        this.router.navigate(['../../employee']);
      }, 
      error: error => {
        alert(error.error.message)
      }});
  }

  private setUserSession(token: string): void {
    if (token) {
      this.authToken = token;
      this.setStorageItem(this.TOKEN_KEY, token);

      this.setSessionExpiry();
      this.isAuthenticated = true;
    } else {
      console.error('User token is undefined');
      this.isAuthenticated = false;
    }
  }

  private setStorageItem(key: string, value: string): void {
    localStorage.setItem(key, value);
    sessionStorage.setItem(key, value);
  }

  private removeStorageItem(key: string): void {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  }

  private setSessionExpiry(): void {
    const expiryTime = new Date().getTime() + this.SESSION_DURATION;
    sessionStorage.setItem(this.SESSION_EXPIRY_KEY, expiryTime.toString());
  }

  private checkSessionExpiry(): void {
    const expiryTime = sessionStorage.getItem(this.SESSION_EXPIRY_KEY);
    if (expiryTime) {
      const currentTime = new Date().getTime();
      if (currentTime >= +expiryTime) {
        this.logout();
      }
    }
  }

  isLoggedIn(): boolean {
    this.checkSessionExpiry();
    this.authToken = this.getToken();
    return !!this.authToken;
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.TOKEN_KEY) || localStorage.getItem(this.TOKEN_KEY);
  }

  logout(): void {
    this.removeStorageItem(this.TOKEN_KEY);
    this.removeStorageItem(this.USER_DATA_KEY);
    sessionStorage.removeItem(this.SESSION_EXPIRY_KEY);
    this.clearSessionStorage();
    this.isAuthenticated = false;
    this.authToken = null;
    this.router.navigate(['/login']);
  }

  private clearSessionStorage(): void {
    sessionStorage.clear();
  }

  // Password management methods
  forgotInstructorPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiURLUsers}/forgot-password`, { email });
  }

  resetUserPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiURLUsers}/reset-password/${token}`, { newPassword });
  }

  requestPasswordReset(email: string): Observable<any> {
    return this.http.post(`${this.apiURLUsers}/forgot-password`, { email });
  }

  // Verification methods
  verify(token: string): Observable<User> {
    return this.http.get<User>(`${this.apiURLUsers}/verify/${token}`);
  }

  // Redirect URL methods
  setRedirectUrl(url: string): void {
    this.redirectUrl = url;
  }

  getRedirectUrl(): string | null {
    const url = this.redirectUrl;
    this.redirectUrl = null;
    return url;
  }

  changeUserPassword(value: Partial<{ password: string | null; passwordConfirm: string | null; }>): Observable<any> {
    return this.http.post(`${this.apiURLUsers}/reset-password/`, { value });
  }
}
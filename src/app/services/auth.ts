import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private baseUrl = 'http://localhost:3000/users';

  // 🔥 state management
  private isLoggedInSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('userId'));
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  isLoggedIn(): boolean {
    return !!localStorage.getItem('userId');
  }

  register(userData: any) {
    return this.http.post(this.baseUrl, userData);
  }

  login(email: string, pass: string) {
    return this.http.get<any[]>(`${this.baseUrl}?email=${email}`);
  }

  setUserSession(user: any) {
    localStorage.setItem('userId', user.id);
    localStorage.setItem('userName', user.fullName);

    this.isLoggedInSubject.next(true); 
  }

  logout() {
    localStorage.clear();
    this.isLoggedInSubject.next(false);
    this.router.navigate(['/login']);
  }
}
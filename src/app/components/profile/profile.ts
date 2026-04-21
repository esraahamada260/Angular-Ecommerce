import { Component, OnInit } from '@angular/core';
import { Auth} from '../../services/auth'

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  user: any;

  constructor(private authService: Auth) {}

  ngOnInit(): void {
  const userData = localStorage.getItem('currentUser');
  console.log('Raw data from localStorage:', userData); // ده هيخلينا نعرف هو قاري إيه بالظبط

  if (userData) {
    try {
      this.user = JSON.parse(userData);
      console.log('Parsed user object:', this.user); // ده هيورينا شكل الـ Object اللي الكود بيتعامل معاه
    } catch (e) {
      console.error('Error parsing user data:', e);
    }
    } else {
      console.warn('No currentUser found in localStorage');
    }
  }

  onLogout() {
    this.authService.logout();
  }
}

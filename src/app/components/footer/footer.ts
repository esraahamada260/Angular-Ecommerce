import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  isLoggedIn = false;
  userName = '';
  cartCount = 0;

  constructor(
    private cartService: CartService,
    private authService: Auth
  ) {}

  ngOnInit() {

    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;

      if (status) {
        const userId = localStorage.getItem('userId');
        this.userName = localStorage.getItem('userName') || '';

        if (userId) {
          this.cartService.getCartItems(userId).subscribe();
        }
      }
    });

    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
  }

  logout() {
    localStorage.clear();
    window.location.reload();
  }


   isMenuOpen = false;
  
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
    }
}

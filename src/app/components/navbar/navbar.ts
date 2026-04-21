import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { Auth } from '../../services/auth';


@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isLoggedIn = false;
  userName = '';
  cartCount = 0;
  user: any;
  userImg: string = '';

  constructor(
    private cartService: CartService,
    private authService: Auth,
    private cdr: ChangeDetectorRef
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

    const storedUser = localStorage.getItem('currentUser');

  if (storedUser) {
    this.user = JSON.parse(storedUser);
    this.userImg = this.user.imgUrl;
  }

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

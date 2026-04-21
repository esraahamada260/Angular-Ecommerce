import { Component, OnInit } from '@angular/core';
import {CartService} from '../../services/cart-service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit{
  cartItems: any[] = [];
  userId = '1'; // ده مثال، المفروض ييجي من الـ Auth

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCartItems(this.userId).subscribe(data => {
      this.cartItems = data;
    });
  }

  onQuantityChange(item: any) {
    if (item.quantity < 1) item.quantity = 1;
    this.cartService.updateCartItem(item.id, item.quantity).subscribe();
  }

  removeItem(id: string) {
    this.cartService.deleteCartItem(id).subscribe(() => {
      this.cartItems = this.cartItems.filter(item => item.id !== id);
    });
  }

  get total() {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
}

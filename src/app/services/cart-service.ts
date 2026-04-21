import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  cartItems: any[] = [];

  // 🔥 ده المهم
  private cartCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCount.asObservable();

  constructor(private http: HttpClient) {}
  
  addToCart(item: any) {
    this.cartItems.push(item);
    this.updateCartCount(); // 🔥 update مباشر

    
  }


  getCartItems(userId: string): Observable<any> {
    return this.http.get<any[]>(`http://localhost:3000/cart?userId=${userId}`)
      .pipe(
        tap(items => {
          this.cartItems = items;
          this.updateCartCount(); // 🔥 لما يجيب من السيرفر
        })
      );
  }

  updateCartItem(id: string, quantity: number) {
    return this.http.patch(`http://localhost:3000/cart/${id}`, { quantity })
      .pipe(
        tap(() => {
          const item = this.cartItems.find(i => i.id === id);
          if (item) item.quantity = quantity;
          this.updateCartCount();
        })
      );
  }

  deleteCartItem(id: string) {
    return this.http.delete(`http://localhost:3000/cart/${id}`)
      .pipe(
        tap(() => {
          this.cartItems = this.cartItems.filter(i => i.id !== id);
          this.updateCartCount();
        })
      );
  }

  private updateCartCount() {
    const total = this.cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
    this.cartCount.next(total);
  }
}
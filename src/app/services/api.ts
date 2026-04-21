import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  // --- Products ---
  getProducts() {
    return this.http.get<any[]>(`${this.baseUrl}/products`);
  }

  getProductById(id: number) {
    return this.http.get<any>(`${this.baseUrl}/products/${id}`);
  }

  getProductsByCategory(category: string) {
    return this.http.get<any[]>(`${this.baseUrl}/products?category=${category}`);
  }

  // --- Cart ---
  getCart(userId: number) {
    return this.http.get<any[]>(`${this.baseUrl}/cart?userId=${userId}`);
  }

  addToCart(item: any) {
    return this.http.post(`${this.baseUrl}/cart`, item);
  }

  updateCartQuantity(id: number, quantity: number) {
    return this.http.patch(`${this.baseUrl}/cart/${id}`, { quantity });
  }

  removeFromCart(id: number) {
    return this.http.delete(`${this.baseUrl}/cart/${id}`);
  }

  // --- Orders ---
  getOrders(userId: number) {
    return this.http.get<any[]>(`${this.baseUrl}/orders?userId=${userId}`);
  }

  placeOrder(order: any) {
    return this.http.post(`${this.baseUrl}/orders`, order);
  }
}

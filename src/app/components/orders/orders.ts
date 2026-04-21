import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order-service';

@Component({
  selector: 'app-orders',
  standalone: false,
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  orders: any[] = [];
  userId: string = '1'; // مفترض ييجي من الـ Auth service

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orderService.getOrders(this.userId).subscribe(data => {
      this.orders = data.map(order => ({ ...order, isExpanded: false }));
    });
  }

  toggleOrder(order: any) {
    order.isExpanded = !order.isExpanded;
  }
}

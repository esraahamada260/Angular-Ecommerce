import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product: any;
  quantity: number = 1;
  successMsg: string = '';

  constructor(
  private route: ActivatedRoute,
  private productService: ProductService,
  private cartService: CartService,
  private cdr: ChangeDetectorRef
) {}

ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.product = data;
        console.log('Data set:', this.product);
        
        // 3. السطر السحري ده بيجبر الصفحة تحدث نفسها
        this.cdr.detectChanges(); 
      }
    });
  }}

  addToCart() {
    const item = {
      productId: this.product.id,
      name: this.product.name,
      price: this.product.price,
      quantity: this.quantity
    };
    this.cartService.addToCart(item);
    this.successMsg = 'Added to cart successfully!';
    setTimeout(() => this.successMsg = '', 3000); // Success toast/alert
  }
}

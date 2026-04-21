import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})

export class ProductList implements OnInit {
  products: any[] = [];
  filteredProducts: any[] = [];
  categories: string[] = [];
  searchTerm: string = '';
  selectedCategory: string = 'All';

  constructor(private productService: ProductService ,private cdr: ChangeDetectorRef) {}

resetFilters() {
  this.searchTerm = '';
  this.selectedCategory = 'All';
  this.filteredProducts = [...this.products]; 
}

ngOnInit(): void {
  this.productService.getProducts().subscribe((data) => {
    this.products = data;
    this.categories = ['All', ...new Set(data.map((p: any) => p.category))];
    
    this.resetFilters(); 
    this.cdr.detectChanges();
  });
}

  applyFilters() {
  this.filteredProducts = this.products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(this.searchTerm.toLowerCase());
    
    const matchesCategory = this.selectedCategory === 'All' || product.category === this.selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
}
}


import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart: any[] = [];
  total = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadCart();
    this.calculateTotal();
  }

  loadCart(): void {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
    }
  }

  calculateTotal(): void {
    this.total = this.cart.reduce((sum, item) => {
      return sum + (item.produit_details_prix_unitaire * item.quantity);
    }, 0);
  }

  updateQuantity(item: any, change: number): void {
    item.quantity += change;
    if (item.quantity <= 0) {
      this.removeItem(item);
    } else {
      this.saveCart();
      this.calculateTotal();
    }
  }

  removeItem(item: any): void {
    this.cart = this.cart.filter(
      cartItem => cartItem.produit_details_produit_id !== item.produit_details_produit_id
    );
    this.saveCart();
    this.calculateTotal();
  }

  saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  clearCart(): void {
    this.cart = [];
    localStorage.removeItem('cart');
    this.calculateTotal();
  }

  checkout(): void {
    alert('Commande validée ! Total: ' + this.total.toFixed(2) + ' €');
    this.clearCart();
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }
}

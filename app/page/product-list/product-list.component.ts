import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SendingService } from '../../services/sending.service';
import { produit } from '../../services/prod.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products: produit[] = [];
  cart: any[] = [];

  constructor(
    private sendingService: SendingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCart();
  }

  loadProducts(): void {
    const emptyProduct: produit = {
      produit_details_id: 0,
      produit_details_produit_id: 0,
      produit_details_qte: 0,
      produit_details_prix_unitaire: 0,
      produit__details_: 0,
      produit__details_date: new Date(),
      produit__details_user_infos_id: 0,
      produit__details_img: ''
    };

    this.sendingService.prod_get(emptyProduct).subscribe(
      (response: any) => {
        if (Array.isArray(response)) {
          this.products = response;
        }
      },
      error => console.error('Erreur chargement produits:', error)
    );
  }

  loadCart(): void {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
    }
  }

  addToCart(product: produit): void {
    const existingItem = this.cart.find(
      item => item.produit_details_produit_id === product.produit_details_produit_id
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({
        ...product,
        quantity: 1
      });
    }

    localStorage.setItem('cart', JSON.stringify(this.cart));
    alert('Produit ajouté au panier !');
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}

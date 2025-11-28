import { Component, OnInit } from '@angular/core';
import { SendingService } from '../../services/sending.service';
import { produit } from '../../services/prod.model';

@Component({
  selector: 'app-admin-products',
  templateUrl: './admin-products.component.html',
  styleUrls: ['./admin-products.component.scss']
})
export class AdminProductsComponent implements OnInit {
  products: produit[] = [];
  newProduct: produit = this.initProduct();
  editMode = false;
  selectedProduct: produit | null = null;

  constructor(private sendingService: SendingService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  initProduct(): produit {
    return {
      produit_details_id: 0,
      produit_details_produit_id: 0,
      produit_details_qte: 0,
      produit_details_prix_unitaire: 0,
      produit__details_: 0,
      produit__details_date: new Date(),
      produit__details_user_infos_id: 0,
      produit__details_img: ''
    };
  }

  loadProducts(): void {
    this.sendingService.prod_get(this.initProduct()).subscribe(
      (response: any) => {
        if (Array.isArray(response)) {
          this.products = response;
        }
      },
      error => console.error('Erreur chargement produits:', error)
    );
  }

  addProduct(): void {
    this.sendingService.prod_new(this.newProduct).subscribe(
      (response: any) => {
        alert('Produit ajouté avec succès');
        this.loadProducts();
        this.newProduct = this.initProduct();
      },
      error => console.error('Erreur ajout produit:', error)
    );
  }

  editProduct(product: produit): void {
    this.editMode = true;
    this.selectedProduct = { ...product };
  }

  updateProduct(): void {
    if (this.selectedProduct) {
      this.sendingService.prod_update(this.selectedProduct).subscribe(
        (response: any) => {
          alert('Produit mis à jour avec succès');
          this.loadProducts();
          this.cancelEdit();
        },
        error => console.error('Erreur mise à jour produit:', error)
      );
    }
  }

  cancelEdit(): void {
    this.editMode = false;
    this.selectedProduct = null;
  }
}

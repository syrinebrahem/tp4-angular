import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {

  productId!: number;
  productFormGroup!: FormGroup;
  submitted: boolean = false;

  constructor(
    private activatedRoute: ActivatedRoute,
    private productsService: ProductsService,
    private fb: FormBuilder
  ) {
    this.productId = this.activatedRoute.snapshot.params['id'];
  }

  ngOnInit(): void {
    // Récupération du produit depuis le service
    this.productsService.getProduct(this.productId).subscribe(product => {
      // Initialisation du formulaire avec les valeurs du produit
      this.productFormGroup = this.fb.group({
        id: [product.id, Validators.required],
        name: [product.name, Validators.required],
        price: [product.price, Validators.required],
        quantity: [product.quantity, Validators.required],
        selected: [product.selected, Validators.required],
        available: [product.available, Validators.required]
      });
    });
  }

  onUpdateProduct(): void {
    this.submitted = true;

    if (this.productFormGroup.invalid) {
      return; // arrêter si le formulaire est invalide
    }

    this.productsService.updateProduct(this.productFormGroup.value)
      .subscribe(
        data => {
          alert("Success: Product updated");
        },
        error => {
          alert("Error: Could not update product");
        }
      );
  }
}

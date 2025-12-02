import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../model/product.model';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css']
})
export class ProductAddComponent implements OnInit {

  productFormGroup!: FormGroup;
  submitted: boolean = false;

  constructor(private fb: FormBuilder, private productsService: ProductsService) {}

  ngOnInit(): void {
    this.productFormGroup = this.fb.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
      quantity: [0, Validators.required],
      selected: [true],
      available: [true]
    });
  }

  onSaveProduct(): void {
    this.submitted = true;

    if (this.productFormGroup.invalid) {
      return;
    }

    this.productsService.save(this.productFormGroup.value).subscribe({
      next: data => {
        alert("Product saved successfully!");
        // Réinitialiser le formulaire
        this.productFormGroup.reset({
          name: '',
          price: 0,
          quantity: 0,
          selected: true,
          available: true
        });
        this.submitted = false;
      },
      error: err => {
        alert("Error saving product: " + err.message);
      }
    });
  }
}

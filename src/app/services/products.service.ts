import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../model/product.model'; 


@Injectable({
  providedIn: 'root'
})
export class ProductsService {


  host: string = "http://localhost:3000";


  constructor(private http: HttpClient) {}


  // Get all products
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + "/products");
  }


  // Get selected products
  getSelectedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + "/products?selected=true");
  }


  // Get available products
  getAvailableProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + "/products?available=true");
  }


  // Search by name
  searchProducts(keyword: string): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + "/products?name_like=" + keyword);
  }


  // Select / unselect a product
  select(product: Product): Observable<Product> {
    product.selected = !product.selected;
    return this.http.put<Product>(this.host + "/products/" + product.id, product);
  }


  // Delete product
  deleteProduct(product: Product): Observable<void> {
    return this.http.delete<void>(this.host + "/products/" + product.id);
  }


  // Save new product
  save(product: Product): Observable<Product> {
    return this.http.post<Product>(this.host + "/products", product);
  }


  // Get product by id
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(this.host + "/products/" + id);
  }


  // Update product
  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(this.host + "/products/" + product.id, product);
  }
}

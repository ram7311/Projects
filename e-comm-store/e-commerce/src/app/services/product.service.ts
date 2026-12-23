import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { product } from '../types/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor() {}

  http = inject(HttpClient);

  getProducts() {
    return this.http.get<product>(environment.apiURL + '/product');
  }
  getProductById(id: string) {
    return this.http.get<product>(environment.apiURL + '/product/' + id);
  }
  addProduct(prod: product) {
    return this.http.post<product>(environment.apiURL + '/product',prod);
  }
  updateProduct(id: string, name: string) {
    return this.http.put<product>(environment.apiURL + '/product/' + id, {
      name: name,
    });
  }
  deleteProduct(id: string) {
    return this.http.delete(environment.apiURL + '/product/'+id);
  }
}
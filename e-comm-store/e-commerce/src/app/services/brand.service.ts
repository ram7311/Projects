import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, resource } from '@angular/core';
import { Brand } from '../types/brand';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  http = inject(HttpClient);
  constructor() {}

  getBrands() {
    return this.http.get<Brand[]>(environment.apiURL + '/brand');
  }

  getBrandById(id: string) {
    return this.http.get<Brand>(environment.apiURL + '/brand/' + id);
  }
  addBrand(name: string) {
    return this.http.post<Brand>(environment.apiURL + '/brand', {
      name: name,
    });
  }
  updateBrand(id: string, name: string) {
    return this.http.put<Brand>(environment.apiURL + '/brand/' + id, {
      name: name,
    });
  }

  deleteBrand(id: string) {
    return this.http.delete(environment.apiURL + '/brand/' + id);
  }
}

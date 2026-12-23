import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../types/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  http = inject(HttpClient);

  constructor() { }
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>('http://localhost:3000/category');
  }

  getCategoryById(id:string): Observable<Category> {
    return this.http.get<Category>('http://localhost:3000/category/'+id);
  }

  addCategory(name:string): Observable<Category>{
    return this.http.post<Category>("http://localhost:3000/category",{
      name:name
    });
  }
  updateCategory(id:string, name:string): Observable<Category>{
    return this.http.put<Category>("http://localhost:3000/category/"+id,{
      name:name
    });
  }

  deleteCategory(id:string):Observable<any>{
    return this.http.delete("http://localhost:3000/category/"+id);
  }
}

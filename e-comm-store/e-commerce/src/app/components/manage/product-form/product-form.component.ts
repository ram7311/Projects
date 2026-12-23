import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import { Category } from '../../../types/category';
import { Brand } from '../../../types/brand';
import { CategoryService } from '../../../services/category.service';
import { BrandService } from '../../../services/brand.service';
import { ProductService } from '../../../services/product.service';
@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule,MatSelectModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent {

  formBuilder = inject(FormBuilder);
  productForm = this.formBuilder.group({
    name: [null,[Validators.required, Validators.minLength(5)]],
    shortDescription: [null,[Validators.required, Validators.minLength(10)]],
    description:[null,[Validators.required, Validators.minLength(50)]],
    price:[null,[Validators.required]],
    discount:[],
    images:this.formBuilder.array([]),
    categoryId:[null,[Validators.required]],
    brandId: [null,[Validators.required]]
  });

  categories: Category[] = [];
  brands: Brand[] = [];

  catergoryService = inject(CategoryService);
  brandService = inject(BrandService);
  productService = inject(ProductService);


  ngOnInit(){
    this.addImage();
    this.catergoryService.getCategories().subscribe((result:Category[])=>{
      this.categories=result;
      console.log("category--->"+result);
    });

    this.brandService.getBrands().subscribe((result:Brand[])=>{
      this.brands = result;
      console.log("brand---> "+result);
    });
    
  }
  addProduct(){
    let product = this.productForm.value;
    console.log("add product call from UI ",product);
    this.productService.addProduct(product as any).subscribe((result)=>{
      alert("product added");
    });
  }

  addImage(){
    this.images.push(this.formBuilder.control(null))
  }
  removeImage(){
    this.images.removeAt(this.images.controls.length-1);
  }
  get images(){
    return this.productForm.get('images') as FormArray;
  }

}
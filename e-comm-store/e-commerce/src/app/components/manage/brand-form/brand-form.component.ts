import { Component, inject } from '@angular/core';
import { BrandService } from '../../../services/brand.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-brand-form',
  imports: [FormsModule, MatInputModule, MatButtonModule],
  templateUrl: './brand-form.component.html',
  styleUrl: './brand-form.component.scss',
})
export class BrandFormComponent {
  brandService = inject(BrandService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  isEdit = false;

  id!: string;
  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.isEdit = true;
      this.brandService.getBrandById(this.id).subscribe((result: any) => {
        console.log(result);
        this.name = result.name;
      });
    }
  }
  name!: string;
  add() {
    console.log('input name is --> ', this.name);
    this.brandService.addBrand(this.name).subscribe((result: any) => {
      alert('Brand Added');
      this.router.navigateByUrl('/admin/brand');
    });
  }

  udpate() {
    this.brandService
      .updateBrand(this.id, this.name)
      .subscribe((result: any) => {
        console.log(result);
        alert('Brand Upddated...');
        this.router.navigateByUrl('/admin/brand');
      });
  }
}

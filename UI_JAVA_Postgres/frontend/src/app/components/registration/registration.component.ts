import { Component, inject } from '@angular/core';
import { ApiService } from '../../api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ToastrService} from 'ngx-toastr';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {

  apiservice = inject(ApiService);
  toastrService = inject(ToastrService);

  name: string ='';
  gender: string ='';
  phone: string ='';
  email: string ='';
  street: string ='';
  city: string ='';
  state: string ='';
  country: string ='';
  pincode: string ='';
  DOB: string ='';
  onRegisterClick(){
    const data = {
      name: this.name,
      gender: this.gender,
      phone: this.phone,
      email: this.email,
      street: this.street,
      city: this.city,
      state: this.state,
      country: this.country,
      pincode: this.pincode,
      DOB: this.DOB
    };
    this.apiservice.createUser(data).subscribe((res:any)=>{
      console.log("Registration Done!");
      this.toastrService.success("Registration Done!");
    })
  }
}

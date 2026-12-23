import { Component, inject } from '@angular/core';
import { ApiService } from '../../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  apiService = inject(ApiService);

  name: string ='';
  pincode:string='';

  onLoginClick(){
    this.apiService.validateUser(this.name,this.pincode).subscribe((result:Boolean)=>{
      if(!result){
        alert("User doesn't exists");
      } else{
        alert("User Logged in successfully");
      }
    })
  }


}

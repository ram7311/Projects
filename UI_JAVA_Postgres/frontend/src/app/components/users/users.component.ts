import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit{

users:any[]=[];
apiService = inject(ApiService);

ngOnInit(): void {
  this.apiService.getAllUsers().subscribe((res:any[])=>{
    this.users=res;
    console.log("users data "+this.users);
  });
}


}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http:HttpClient) { }

  createUser(data: any):Observable<any>{

    return this.http.post<any>('http://localhost:8080/user/createUser',data);
  }

  validateUser(name:string, pincode:string):Observable<boolean>{

    return this.http.get<boolean>('http://localhost:8080/user/'+name+'/'+pincode);

  }

  getAllUsers():Observable<any[]>{
    return this.http.get<any[]>('http://localhost:8080/user/findAll');
  }
}

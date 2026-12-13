import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoginRequest, LoginResponse } from './auth.modal';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  getLogin(reqBody: LoginRequest) : Observable<LoginResponse> {
    console.log("login service called")
     // return this.http.post<LoginResponse>('http://localhost:3000/users',reqBody)
    return of({
      success: true,
      message: "Login success",
      token: 'token-123',
      data:
      {
        id: 1,
        name: "mayuri",
        email: "mayukella@gmail.com",
        role: "ADMIN"
      }
    })


  }
}

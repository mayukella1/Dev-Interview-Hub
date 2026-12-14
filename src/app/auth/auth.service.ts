import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CreateAccountRequest, LoginRequest, LoginResponse } from './auth.modal';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  getLogin(reqBody: LoginRequest): Observable<LoginResponse> {
    console.log("login service called")
    return this.http.post<LoginResponse>('http://localhost:8080/api/auth/login', reqBody)
    // return of({
    //   success: true,
    //   message: "Login success",
    //   token: 'token-123',
    //   data:
    //   {
    //     id: 1,
    //     name: "mayuri",
    //     email: "mayukella@gmail.com",
    //     role: "ADMIN"
    //   }
    // })


  }


  createAccount(reqBody: CreateAccountRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('http://localhost:8080/api/auth/register', reqBody)
  }
}

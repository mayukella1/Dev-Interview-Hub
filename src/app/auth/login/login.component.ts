import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  loginForm: any;
  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)])
    })
  }

  loginSubmit() {
    if (this.loginForm.valid) {
      const reqBody = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password
      }
      this.authService.getLogin(reqBody).subscribe({
        next: (resp) => {
          console.log(resp);
          localStorage.setItem('token-key', resp.accessToken);
          localStorage.setItem('role', resp.role)
          console.log(localStorage.getItem('token-key'));
          console.log(localStorage.getItem('role'));
          if (resp.role == 'USER') {
            this.router.navigate(['/user/dashboard'])
          }
          else {
            this.router.navigate(['/admin/dashboard'])

          }
        },
        error: (err) => {
          console.log(err)
        }
      })
    }

  }

  createAccount() {
    this.router.navigate(['/auth/create-account'])
  }


}

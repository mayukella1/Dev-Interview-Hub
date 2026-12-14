import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-account',
  imports: [
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    ReactiveFormsModule
  ],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.scss'
})
export class CreateAccountComponent implements OnInit{
  signinForm:any;

  constructor(private authService:AuthService, private router:Router){}
  ngOnInit(): void {
   this.signinForm = new FormGroup({
    name: new FormControl('',Validators.required),
    email:new FormControl('',[Validators.required,Validators.email]),
    password:new FormControl('',[Validators.required])
   })
  }

  formSubmit(){
    console.log(this.signinForm.value);
     const reqBody = {
      name: this.signinForm.value.name,
      email: this.signinForm.value.email,
      password: this.signinForm.value.password
     }
    this.authService.createAccount(reqBody).subscribe({
      next:(resp)=>{
        // console.log(resp);
        this.router.navigate(['/auth/login'])
      },
      error:(err)=>{
        // console.log(err)
      }
    })
  }
}

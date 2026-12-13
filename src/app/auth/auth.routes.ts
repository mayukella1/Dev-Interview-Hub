import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { ForgotPasswordComponent } from "./forgot-password/forgot-password.component";
import { ResetPasswordComponent } from "./reset-password/reset-password.component";
import { CreateAccountComponent } from "./create-account/create-account.component";


export const routes:Routes = [
   {
    path:'',redirectTo:'login',pathMatch:'full'
   },
   {
    path:'login',component:LoginComponent
   },
   {
    path:'forgot-password',component:ForgotPasswordComponent
   },
   {
    path:'reset-password',component:ResetPasswordComponent
   },
   {
    path:'create-account',component:CreateAccountComponent
   }
]
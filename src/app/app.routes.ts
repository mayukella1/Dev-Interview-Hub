import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth/auth.component';
import { AdminComponent } from './admin/admin/admin.component';
import { UserComponent } from './user/user/user.component';

export const routes: Routes = [
    {
        path:'',redirectTo:'/auth',pathMatch:'full'
    },
    {
        path:'auth',component:AuthComponent,
        loadChildren: ()=> 
           import('./auth/auth.routes').then((m)=>m.routes)
    },
    {
        path:'admin',component:AdminComponent,
        loadChildren:()=>
           import('./admin/admin.routes').then((m)=>m.routes)
    },
    {
        path:'user',component:UserComponent,
        loadChildren:()=>
            import('./user/user.routes').then((m)=>m.routes)
    }
];

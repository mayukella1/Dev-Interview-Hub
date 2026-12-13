import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { ReportsComponent } from "./reports/reports.component";
import { UsersComponent } from "./users/users.component";
import { AllExperiencesComponent } from "./all-experiences/all-experiences.component";


export const routes:Routes = [
    {
        path:'',redirectTo:'dashboard',pathMatch:'full'
    },
    {
        path:'dashboard',component:DashboardComponent
    },
    {
        path:'reports',component:ReportsComponent
    },
    {
        path:'users',component:UsersComponent
    },
    {
        path:'all-experiences',component:AllExperiencesComponent
    }
]
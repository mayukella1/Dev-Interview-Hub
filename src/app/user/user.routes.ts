import { Routes } from "@angular/router";
import { UserDashboardComponent } from "./user-dashboard/user-dashboard.component";
import { ShareExperienceComponent } from "./share-experience/share-experience.component";

export const routes:Routes = [
    {
        path:'',redirectTo:'dashboard',pathMatch:'full'
    },
    {
        path:'dashboard',component:UserDashboardComponent
    },
    {
        path:'share-experience',component:ShareExperienceComponent
    }
]
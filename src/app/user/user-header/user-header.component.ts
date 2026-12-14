import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ShareExperienceComponent } from '../share-experience/share-experience.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-header',
  imports: [MatIconModule,MatToolbarModule],
  templateUrl: './user-header.component.html',
  styleUrl: './user-header.component.scss'
})
export class UserHeaderComponent {
  constructor(private router:Router){}
shareExperience(){
  this.router.navigate(['/user/share-experience'])
}

goToSignin(){
  this.router.navigate(['/auth/create-account'])
}

logout(){
  localStorage.clear();
  this.router.navigate(['/auth/login'])
}
}

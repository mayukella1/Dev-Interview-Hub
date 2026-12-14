import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { UserDashboardService } from '../user-dashboard.service';
import { Router } from '@angular/router';
import { InterviewExpRequest } from '../user.modal';

@Component({
  selector: 'app-share-experience',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    ReactiveFormsModule
  ],
  templateUrl: './share-experience.component.html',
  styleUrl: './share-experience.component.scss'
})
export class ShareExperienceComponent implements OnInit{
  shareExpForm:any;
  constructor(private userService:UserDashboardService,private router:Router){}
  ngOnInit(): void {
    this.shareExpForm = new FormGroup({
      companyname:new FormControl(''),
      role:new FormControl(''),
      experienceLevel:new FormControl(''),
      diffcultyLevel:new FormControl(''),
      technologies:new FormControl(''),
      finalFeedback:new FormControl(''),
      tipsForOthers:new FormControl(''),
      questions:new FormControl('')
    })
  }

  formSubmit(){
    console.log(this.shareExpForm.value);
    const expDetailsRequest:InterviewExpRequest = {
      companyName: this.shareExpForm.value.companyname,
      role: this.shareExpForm.value.role,
      experienceLevel: Number(this.shareExpForm.value.experienceLevel),
      difficultyLevel: this.shareExpForm.value.diffcultyLevel,
      technologies: this.shareExpForm.value.technologies,
      finalFeedback: this.shareExpForm.value.finalFeedback,
      tipsForOthers: this.shareExpForm.value.tipsForOthers,
      questions: [this.shareExpForm.value.questions]
    }
    this.userService.addExperienceDetails(expDetailsRequest).subscribe({
      next:(resp)=>{
        console.log(resp);
        this.router.navigate(['/user/dashboard']);
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}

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
      explevel:new FormControl(''),
      difficulty:new FormControl(''),
      technologies:new FormControl(''),
      roundtype:new FormControl(''),
      questions:new FormControl(''),
      outcome:new FormControl(''),
      tips:new FormControl('')
    })
  }

  formSubmit(){
    console.log(this.shareExpForm.value);
    const expDetailsRequest = {
      companyName: this.shareExpForm.value.companyname,
      title: this.shareExpForm.value.role,
      expLevel: this.shareExpForm.value.explevel,
      difficulty: this.shareExpForm.value.difficulty,
      technology: this.shareExpForm.value.technologies,
      levelofRounds: this.shareExpForm.value.roundtype,
      description: this.shareExpForm.value.questions,
      outcome: this.shareExpForm.value.outcome,
      tips: this.shareExpForm.value.tips,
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

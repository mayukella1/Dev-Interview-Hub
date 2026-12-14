import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FilterComponent } from '../filter/filter.component';
import { UserDashboardService } from '../user-dashboard.service';
import { InterviewExperience } from '../user.modal';
import { FormControl, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-user-dashboard',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    FilterComponent,
    ReactiveFormsModule
  ],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.scss'
})
export class UserDashboardComponent implements OnInit {
  experiences: InterviewExperience[] = [];
  searchControl = new FormControl('');
  searchMessage: any = "";
  tempExpList: InterviewExperience[] = [];
  receiveTechData: any;
  receiveExpData: any;
  receiveOutcomeData: any;

  constructor(private userDashboardService: UserDashboardService) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.subscribe((resp) => {
      this.searchMessage = resp;
      console.log(this.searchMessage,'===============')
      this.filteredList()
    })
    this.userDashboardService.getExperienceDetails().subscribe({
      next: (response) => {
        console.log(response.content)
        // console.log(response.companyName)
        this.experiences = response.content as InterviewExperience[];

        this.tempExpList = response.content as InterviewExperience[];
        console.log('afte api call ',this.tempExpList);

      },
      error: (error) => {
        // console.error('Unable to load interview experiences:', error);
      }
    });
  }

  filteredList() {
    console.log('called')
    this.tempExpList = this.experiences.filter(user => {
      const searchResult = user.companyName.toLowerCase().includes(this.searchMessage.toLowerCase())
      const technologyResult = user.technologies.toLowerCase().includes(this.receiveTechData.toLowerCase())
      const outcomeResult = user.finalFeedback.toLowerCase().includes(this.receiveOutcomeData.toLowerCase())
      console.log(technologyResult)
      return searchResult && technologyResult && outcomeResult
      // return searchResult
    }
    );
    console.log(this.tempExpList)
  }

  receivaFilteredValues(event: any) {
    this.receiveTechData = event.technology;
    this.receiveOutcomeData = event.outcome;
     this.filteredList();
  }

}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type { InterviewExperience, InterviewExpRequest } from './user.modal';


@Injectable({
  providedIn: 'root'
})
export class UserDashboardService {

  constructor(private http:HttpClient) { }

  getExperienceDetails(){
   return this.http.get('http://localhost:3000/experiences')
  }

  addExperienceDetails(expRequest:InterviewExpRequest){
    return this.http.post<InterviewExperience>('http://localhost:3000/experiences',expRequest)
  }
}

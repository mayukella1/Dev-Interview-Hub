import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type { InterviewExperience, InterviewExperienceResponse, InterviewExpRequest } from './user.modal';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class UserDashboardService {

  constructor(private http:HttpClient) { }

  getExperienceDetails():Observable<InterviewExperienceResponse>{
   return this.http.get<InterviewExperienceResponse>('http://localhost:8080/api/feedback')
  }

  addExperienceDetails(expRequest:InterviewExpRequest){
    return this.http.post<InterviewExperience>('http://localhost:8080/api/feedback/create',expRequest)
  }
}

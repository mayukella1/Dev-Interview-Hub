export interface InterviewExperienceResponse {
  content: InterviewExperience[];
  page: PageDetails;
}

export interface InterviewExperience {
  companyName: string;
  role: string;
  experienceLevel: number;
  diffcultyLevel: string;
  technologies: string;
  finalFeedback: string;
  tipsForOthers: string;
  questions: InterviewQuestion[];
  id: number;
}

export interface InterviewQuestion {
  questions: string;
  id: number;
}

export interface PageDetails {
  number: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface InterviewExpRequest {
    companyName:string,
    role:string,
    experienceLevel:number,
    difficultyLevel:string,
    technologies:string,
    finalFeedback:string,
    tipsForOthers:string,
    questions:string[]
}
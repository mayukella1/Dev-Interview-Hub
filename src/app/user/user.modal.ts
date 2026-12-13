export interface InterviewExperience {
    id:number,
    technology:string,
    levelofRounds:number,
    outcome:string,
    title:string,
    description:string,
    companyName:string,
    votes:number,
    comments:number,
    time:string
}

export interface InterviewExpRequest {
    companyName:string,
    title:string,
    expLevel:string,
    difficulty:string,
    technology:string,
    levelofRounds:string,
    description:string,
    outcome:string,
    tips:string
}
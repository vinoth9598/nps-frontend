export interface User{
    _id:string ;
    name:string ;
    email:string ;
    role:"user"|"admin" ;
} ;

export interface Survey{
    _id:string ;
    title:string ;
    question:string ;
    description?:string ;
    isActive:boolean ;
    createdBy?:User ;
    createdAt?:string ;
}

export interface SurveyResponse {
    _id:string;
    survey: Survey;
    score: number;
    category: "Promoter" | "Passive" | "Detractor";
    feedback?: string;
    createdAt: string;
}

export interface NPSStatistics {
  totalResponses: number;
  promoters: number;
  passives: number;
  detractors: number;
  promoterPercentage: number;
  passivePercentage: number;
  detractorPercentage: number;
  npsScore: number;
}

export interface Response {
  _id: string;
  survey: string;
  user: string;
  score: number;
  category: "Promoter" | "Passive" | "Detractor";
  createdAt: string;
}

export interface SurveyReference {
  _id: string;
  title: string;
  question: string;
}

export interface MyResponses {
  _id: string;
  survey: SurveyReference;
  score: number;
  category: "Promoter" | "Passive" | "Detractor";
  feedback?: string;
  createdAt: string;
}
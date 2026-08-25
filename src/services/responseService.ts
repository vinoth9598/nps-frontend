import api from "./api";

export interface SubmitResponseData {
  surveyId: string;
  score: number;
  feedback?: string;
}

export const submitResponse = async (
  data: SubmitResponseData
) => {
  const response = await api.post(
    "/response",
    data
  );

  return response.data;
};

export const getMyResponses = async () => {
  const response = await api.get(
    "/response/my"
  );

  return response.data;
};

export const getSurveyResponses = async (
  surveyId: string
) => {
  const response = await api.get(
    `/response/survey/${surveyId}`
  );

  return response.data;
};



export interface NPSData {
  surveyId: string;
  surveyTitle: string;
  totalResponses: number;

  promoters: number;
  passives: number;
  detractors: number;

  promoterPercentage: number;
  passivePercentage: number;
  detractorPercentage: number;

  npsScore: number;
}

export const getNPSScore = async (
  surveyId: string
): Promise<NPSData> => {
  const response = await api.get(
    `/response/survey/${surveyId}/nps`
  );

  return response.data;
};
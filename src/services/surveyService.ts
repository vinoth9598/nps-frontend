import api from "./api";

export interface Survey {
  _id: string;
  title: string;
  question: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface SurveyFormData {
  title: string;
  question: string;
}

export const getSurveys = async (): Promise<Survey[]> => {
  const response = await api.get("/surveys");
  return response.data.surveys || response.data;
};

export const getSurveyById = async (
  id: string
): Promise<Survey> => {
  const response = await api.get(`/surveys/${id}`);
  return response.data.survey || response.data;
};

export const createSurvey = async (
  data: SurveyFormData
) => {
  const response = await api.post("/surveys", data);
  return response.data;
};

export const updateSurvey = async (
  id: string,
  data: SurveyFormData
) => {
  const response = await api.put(
    `/surveys/${id}`,
    data
  );

  return response.data;
};

export const deleteSurvey = async (
  id: string
) => {
  const response = await api.delete(
    `/surveys/${id}`
  );

  return response.data;
};
import http from './http';
import type { Content } from '../models/Content';

export const getContents = async (): Promise<Content[]> => {
  const response = await http.get<Content[]>('/Contents/getAll');
  return response.data;
};

export const getContentById = async (id: number): Promise<Content> => {
  const response = await http.get<Content>(`/Contents/getById/${id}`);
  return response.data;
};

export const uploadContent = async (title: string, genresId: number, videoFile: File, photoFile?: File): Promise<void> => {
  const formData = new FormData();
  formData.append('Title', title);
  formData.append('GenresId', genresId.toString());
  formData.append('VideoFile', videoFile);
  if (photoFile) {
    formData.append('PhotoFile', photoFile);
  }

  await http.post('/Contents/add', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const deleteContent = async (id: number): Promise<void> => {
  await http.delete(`/Contents/delete/${id}`);
};

export const saveHistoryProgress = async (userId: number, videoId: number, progress: number): Promise<void> => {
  await http.post('/History/save-progress', {
    userId,
    videoId,
    progress
  });
};
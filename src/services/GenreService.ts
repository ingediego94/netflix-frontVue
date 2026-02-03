import http from './http';
import type { Genre } from '../models/Genre';

export const getGenres = async (): Promise<Genre[]> => {
  const response = await http.get<Genre[]>('/Genre/getAll');
  return response.data;
};

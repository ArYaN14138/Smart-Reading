import http from './http';

export const requestExplanation = async (payload) => {
  const { data } = await http.post('/ai/explain', payload);
  return data;
};

export const requestDictionary = async (payload) => {
  const { data } = await http.post('/ai/translate', payload);
  return data;
};

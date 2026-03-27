import http from './http';

export const fetchPdfDocuments = async () => {
  const { data } = await http.get('/pdfs');
  return data;
};

export const fetchPdfDocumentById = async (id) => {
  const { data } = await http.get(`/pdfs/${id}`);
  return data;
};

export const uploadPdfDocument = async (formData) => {
  const { data } = await http.post('/pdfs/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return data;
};

export const deletePdfDocument = async (id) => {
  const { data } = await http.delete(`/pdfs/${id}`);
  return data;
};

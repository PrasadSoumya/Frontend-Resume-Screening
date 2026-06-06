import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadJob = async (fileOrText, isFile = true) => {
  if (isFile) {
    const formData = new FormData();
    formData.append('file', fileOrText);
    return api.post('/upload-job', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } else {
    return api.post('/upload-job', { text: fileOrText });
  }
};

export const uploadResumes = async (files) => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });
  return api.post('/upload-resumes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const screenCandidates = async () => {
  return api.post('/screen-candidates');
};

export const getCandidates = async () => {
  return api.get('/candidates');
};

export const getCandidateById = async (id) => {
  return api.get(`/candidate/${id}`);
};

export const getAnalytics = async () => {
  return api.get('/analytics');
};

export default api;

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
    analyzeRepo: async (repoUrl) => {
        const response = await axios.post(`${API_URL}/analyze`, { repoUrl });
        return response.data;
    },
    getContributors: async () => {
        const response = await axios.get(`${API_URL}/contributors`);
        return response.data;
    },
    getTimeline: async () => {
        const response = await axios.get(`${API_URL}/timeline`);
        return response.data;
    },
    getHotspots: async () => {
        const response = await axios.get(`${API_URL}/hotspots`);
        return response.data;
    },
    getInsights: async () => {
        const response = await axios.get(`${API_URL}/insights`);
        return response.data;
    },
    getSummary: async () => {
        const response = await axios.get(`${API_URL}/summary`);
        return response.data;
    }
};

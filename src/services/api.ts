import axios from 'axios';

const API_BASE_URL = 'https://api.example.com'; // Replace with your API base URL

export const fetchData = async <T = any>(endpoint: string): Promise<T> => {
    try {
        const response = await axios.get<T>(`${API_BASE_URL}/${endpoint}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(`Error fetching data: ${error.message}`);
        }
        throw error;
    }
};

export const postData = async <T = any, U = any>(endpoint: string, data: U): Promise<T> => {
    try {
        const response = await axios.post<T>(`${API_BASE_URL}/${endpoint}`, data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(`Error posting data: ${error.message}`);
        }
        throw error;
    }
};

// Add more API functions as needed
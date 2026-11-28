import axios from 'axios';
import { useReducer } from 'react';
import { data } from 'react-router-dom';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000', // Use your Django API base URL
  timeout: 10000,
});

export const registerApi = async (username, email, password, name, dateOfBirth) => {
    const userData = {
        username: username,
        password: password,
        name: name,
        email_id: email,
        date_of_birth: dateOfBirth
    }

    const response = await api.post('/api/users', userData);
    return response.data;
};

export const loginApi = async (username, password) => {
    const loginFormData = {
        username: username,
        password: password
    }
    const response = await api.post('/api/users/login', loginFormData, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
    return response.data;
};

export const getUsersApi = async (accessToken, sortColumn, sortType, searchFilters) => {
    const response = await api.get('/api/users', {
        params: {
            sort_by: sortColumn,
            sort_type: sortType,
            ...searchFilters
        },
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    return response.data;
};

export const updateUserApi = async (user_id, username, email, name, dateOfBirth, accessToken) => {
    const userUpdatedData = {
        username: username,
        name: name,
        email_id: email,
        date_of_birth: dateOfBirth
    }
    const response = await api.put(`/api/users/${user_id}/update`, userUpdatedData, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    return response.data
}

export const getCurrentUserApi = async (accessToken) => {
    const response = await api.get('/api/users/me', {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    return response.data;
}

export const getCredentialsApi = async (accessToken, user_id, searchFilters) => {
    const response = await api.get(`/api/credential/${user_id}/user`, {
        params: searchFilters,
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    return response.data;
}

export const addCredentialApi = async (accessToken, user_id, credentialData) => {
    const response = await api.post(`/api/credential/${user_id}/user`, credentialData, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    });
    return response.data;
}

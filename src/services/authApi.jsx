import axios from "axios";

const AUTH_API_URL = "http://localhost:8080/api/auth";

export const signup = async (userData) => {
    const response = await axios.post(`${AUTH_API_URL}/signup`, userData);
    return response.data;
};

export const login = async (email, password) => {
    const response = await axios.post(`${AUTH_API_URL}/login`, {
        email: email,
        password: password
    });
    return response.data;
};
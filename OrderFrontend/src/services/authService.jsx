import axios from "axios";

const API = "http://localhost:8080/users";

export const registerUser = (user) => {
    return axios.post(API, user);
};

export const loginUser = (email) => {
    return axios.get(`${API}/email/${email}`);
};
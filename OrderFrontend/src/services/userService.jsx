import axios from "axios";

const API = "http://localhost:8080/users";

export const getUsers = () => axios.get(API);

export const getUserById = (id) => axios.get(`${API}/${id}`);

export const addUser = (user) => axios.post(API, user);

export const updateUser = (id, user) => axios.put(`${API}/${id}`, user);

export const deleteUser = (id) => axios.delete(`${API}/${id}`);
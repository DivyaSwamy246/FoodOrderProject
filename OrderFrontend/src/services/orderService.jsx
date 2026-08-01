import axios from "axios";

const API = "http://localhost:8080/orders";

export const getOrders = () => axios.get(API);

export const getOrderById = (id) =>
    axios.get(`${API}/${id}`);

export const placeOrder = (order) =>
    axios.post(API, order);

export const updateOrder = (id, order) =>
    axios.put(`${API}/${id}`, order);

export const deleteOrder = (id) =>
    axios.delete(`${API}/${id}`);